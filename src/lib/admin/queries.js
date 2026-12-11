import { and, count, desc, eq, gte, ilike, isNotNull, isNull, lte, or, sql } from "drizzle-orm";
import { db } from "../db.js";
import { posts, leads, contacts } from "../../db/schema.js";
import { runArticleCron } from "../article-cron.js";
import { articleCronDeps } from "../article-cron-deps.js";
import { isChatStorageReady } from "../chat/store.js";

/*
 * Lectures de l'admin, côté serveur uniquement. Les filtres et la pagination se font
 * en base : les compteurs portent sur TOUS les articles et TOUTES les demandes, pas
 * seulement sur la page affichée.
 */

const rowsOf = (result) => result?.rows ?? result ?? [];
const likePattern = (q) => `%${q.replace(/[\\%_]/g, (c) => `\\${c}`)}%`;

/* ------------------------------------------------------------------ Articles */

/** Articles dont le SEO a une erreur bloquante (mêmes règles que checkSeoHealth, niveau « error »). */
const seoToFixCondition = sql`(
  ${posts.seoTitle} is null or btrim(${posts.seoTitle}) = '' or char_length(${posts.seoTitle}) > 42
  or ((${posts.seoDescription} is null or btrim(${posts.seoDescription}) = '') and (${posts.excerpt} is null or btrim(${posts.excerpt}) = ''))
  or (${posts.seoDescription} is not null and btrim(${posts.seoDescription}) <> ''
      and char_length(btrim(${posts.seoDescription})) not between 130 and 160)
)`;

export async function getArticleCounts() {
  const [row] = await db
    .select({
      total: count(),
      published: sql`count(*) filter (where ${posts.publishedAt} is not null)`.mapWith(Number),
      drafts: sql`count(*) filter (where ${posts.publishedAt} is null)`.mapWith(Number),
      seoToFix: sql`count(*) filter (where ${seoToFixCondition})`.mapWith(Number),
    })
    .from(posts);
  return {
    total: Number(row?.total || 0),
    published: row?.published || 0,
    drafts: row?.drafts || 0,
    seoToFix: row?.seoToFix || 0,
  };
}

export const ARTICLE_PAGE_SIZE = 20;

/**
 * @param {{ status?: string, source?: string, topic?: string, q?: string, seo?: string,
 *           from?: string, to?: string, page?: number }} filters
 */
export async function listArticles(filters = {}) {
  const where = [];
  if (filters.status === "en-ligne") where.push(isNotNull(posts.publishedAt));
  if (filters.status === "brouillon") where.push(isNull(posts.publishedAt));
  if (filters.source === "manual" || filters.source === "auto") where.push(eq(posts.source, filters.source));
  if (filters.topic === "digital") where.push(eq(posts.topic, "digital"));
  if (filters.topic === "commercial") where.push(or(eq(posts.topic, "commercial"), isNull(posts.topic)));
  if (filters.seo === "a-corriger") where.push(seoToFixCondition);
  if (filters.q) where.push(or(ilike(posts.title, likePattern(filters.q)), ilike(posts.slug, likePattern(filters.q))));
  if (/^\d{4}-\d{2}-\d{2}$/.test(filters.from || "")) where.push(gte(posts.createdAt, new Date(`${filters.from}T00:00:00`)));
  if (/^\d{4}-\d{2}-\d{2}$/.test(filters.to || "")) where.push(lte(posts.createdAt, new Date(`${filters.to}T23:59:59`)));
  const condition = where.length ? and(...where) : undefined;

  const page = Math.max(1, Number(filters.page) || 1);
  const [{ total }] = await db.select({ total: count() }).from(posts).where(condition);
  const rows = await db
    .select({
      id: posts.id,
      title: posts.title,
      slug: posts.slug,
      excerpt: posts.excerpt,
      seoTitle: posts.seoTitle,
      seoDescription: posts.seoDescription,
      publishedAt: posts.publishedAt,
      createdAt: posts.createdAt,
      updatedAt: posts.updatedAt,
      source: posts.source,
      topic: posts.topic,
      faqCount: sql`coalesce(jsonb_array_length(case when jsonb_typeof(${posts.faq}) = 'array' then ${posts.faq} end), 0)`.mapWith(Number),
    })
    .from(posts)
    .where(condition)
    .orderBy(desc(sql`coalesce(${posts.updatedAt}, ${posts.createdAt})`))
    .limit(ARTICLE_PAGE_SIZE)
    .offset((page - 1) * ARTICLE_PAGE_SIZE);

  return { rows, total: Number(total), page, pageCount: Math.max(1, Math.ceil(Number(total) / ARTICLE_PAGE_SIZE)) };
}

/** Titres de tous les articles, pour l'alerte de cannibalisation. */
export async function listArticleTitles() {
  return db.select({ id: posts.id, title: posts.title, slug: posts.slug }).from(posts);
}

/* ------------------------------------------------------------------ Demandes */

/** Les demandes d'offre (leads) et les messages de contact, réunis dans une seule boîte. */
const inquiriesUnion = sql`(
  select 'lead' as type, id, full_name, email, phone, company_name, null::text as subject, message,
         coalesce(status, 'new') as status, created_at
  from leads
  union all
  select 'contact' as type, id, full_name, email, null::text, null::text, subject, message,
         coalesce(status, 'new'), created_at
  from contacts
) as inquiries`;

export const INQUIRY_PAGE_SIZE = 20;
export const INQUIRY_STATUSES = ["new", "contacted", "closed"];

/** Première ligne « Offre demandée: … » écrite par submitLead. */
function splitOffer(message) {
  const text = String(message || "");
  const match = text.match(/^Offre demandée:\s*(.+?)(?:\n\n|$)/);
  if (!match) return { offer: null, message: text };
  return { offer: match[1].trim(), message: text.slice(match[0].length).trim() };
}

function toInquiry(row) {
  const { offer, message } = row.type === "lead" ? splitOffer(row.message) : { offer: null, message: row.message || "" };
  return {
    type: row.type,
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    companyName: row.company_name,
    subject: row.subject,
    offer,
    message,
    status: INQUIRY_STATUSES.includes(row.status) ? row.status : "new",
    createdAt: row.created_at,
  };
}

export async function getInquiryCounts() {
  const result = await db.execute(sql`
    select
      count(*)::int as total,
      count(*) filter (where status = 'new')::int as "new",
      count(*) filter (where status = 'contacted')::int as contacted,
      count(*) filter (where status = 'closed')::int as closed,
      count(*) filter (where created_at >= date_trunc('month', now()))::int as "thisMonth"
    from ${inquiriesUnion}`);
  const [row] = rowsOf(result);
  return {
    total: Number(row?.total || 0),
    new: Number(row?.new || 0),
    contacted: Number(row?.contacted || 0),
    closed: Number(row?.closed || 0),
    thisMonth: Number(row?.thisMonth || 0),
  };
}

/** @param {{ status?: string, type?: string, q?: string, page?: number, limit?: number }} filters */
export async function listInquiries(filters = {}) {
  const where = [sql`true`];
  if (INQUIRY_STATUSES.includes(filters.status)) where.push(sql`status = ${filters.status}`);
  if (filters.type === "lead" || filters.type === "contact") where.push(sql`type = ${filters.type}`);
  if (filters.q) {
    const p = likePattern(filters.q);
    where.push(sql`(full_name ilike ${p} or email ilike ${p} or coalesce(phone, '') ilike ${p}
      or coalesce(company_name, '') ilike ${p} or coalesce(subject, '') ilike ${p} or coalesce(message, '') ilike ${p})`);
  }
  const condition = sql.join(where, sql` and `);
  const limit = filters.limit || INQUIRY_PAGE_SIZE;
  const page = Math.max(1, Number(filters.page) || 1);

  const [countRow] = rowsOf(await db.execute(sql`select count(*)::int as total from ${inquiriesUnion} where ${condition}`));
  const total = Number(countRow?.total || 0);
  const rows = rowsOf(
    await db.execute(sql`select * from ${inquiriesUnion} where ${condition}
      order by created_at desc limit ${limit} offset ${(page - 1) * limit}`),
  );
  return { rows: rows.map(toInquiry), total, page, pageCount: Math.max(1, Math.ceil(total / limit)) };
}

/** Une demande, pour l'aide IA (la donnée vient de la base, jamais du navigateur). */
export async function getInquiry(type, id) {
  if (type === "lead") {
    const [row] = await db.select().from(leads).where(eq(leads.id, id)).limit(1);
    if (!row) return null;
    const { offer, message } = splitOffer(row.message);
    return { type, fullName: row.fullName, companyName: row.companyName, subject: offer ? `Offre : ${offer}` : null, message };
  }
  if (type === "contact") {
    const [row] = await db.select().from(contacts).where(eq(contacts.id, id)).limit(1);
    if (!row) return null;
    return { type, fullName: row.fullName, companyName: null, subject: row.subject, message: row.message };
  }
  return null;
}

/* ---------------------------------------------------------------- Messagerie */

/** Conversations ouvertes qui attendent l'équipe (message non lu ou conseiller demandé). Null si le chat n'est pas installé. */
export async function getChatAttentionCount() {
  try {
    if (!(await isChatStorageReady())) return null;
    const [row] = rowsOf(
      await db.execute(sql`
        select count(*)::int as n from chat_conversations c
        where c.status = 'open'
          and (c.mode = 'human' or c.human_requested_at is not null)
          and exists (
            select 1 from chat_messages m
            where m.conversation_id = c.id and m.role = 'visitor'
              and (c.admin_last_read_at is null or m.created_at > c.admin_last_read_at)
        )`),
    );
    return Number(row?.n || 0);
  } catch (error) {
    console.error("admin: chat attention count failed", error);
    return null;
  }
}

/* ----------------------------------------------------------------- Générateur */

/**
 * État du générateur automatique, en LECTURE SEULE (même logique que ?dryRun=1 :
 * ni appel à Mistral, ni écriture).
 * @returns {Promise<{ state: "ready"|"waiting"|"paused"|"empty"|"error", detail: object }>}
 */
export async function getGeneratorStatus() {
  try {
    const { status, body } = await runArticleCron({ dryRun: true, deps: articleCronDeps });
    if (status === 503) return { state: "paused", detail: body };
    if (body.wouldGenerate) return { state: "ready", detail: body };
    if (body.nextAllowedAt) return { state: "waiting", detail: body };
    return { state: "empty", detail: body };
  } catch (error) {
    return { state: "error", detail: { error: error.message } };
  }
}
