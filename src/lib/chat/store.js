import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { and, asc, desc, eq, gt, gte, sql } from "drizzle-orm";
import { db } from "../db.js";
import { chatConversations, chatMessages } from "../../db/schema.js";

/*
 * Accès base du chat. Un visiteur est reconnu par l'id de sa conversation et
 * un jeton secret gardé dans son navigateur ; seul le hachage du jeton est stocké.
 */

export const MAX_MESSAGE_LENGTH = 1500;

const sha256 = (value) => createHash("sha256").update(value).digest("hex");

export function hashIp(ip) {
  if (!ip) return null;
  return sha256(`${ip}|${process.env.ADMIN_SECRET || "suzali-chat"}`).slice(0, 32);
}

/** Nettoie un texte saisi : caractères de contrôle retirés, longueur bornée. */
export function cleanText(value, max = MAX_MESSAGE_LENGTH) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\r\n?/g, "\n")
    .trim()
    .slice(0, max);
}

const EMAIL_PATTERN = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i;

export function isValidEmail(value) {
  return typeof value === "string" && value.length <= 200 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

/** Premier email écrit dans un message, s'il y en a un. */
export function findEmail(text) {
  const match = text.match(EMAIL_PATTERN);
  return match && isValidEmail(match[0]) ? match[0].toLowerCase() : null;
}

/* ------------------------------------------------------------------ */
/* Disponibilité : la bulle ne s'affiche que si les tables existent.   */
/* ------------------------------------------------------------------ */

let availability = { value: null, checkedAt: 0 };

export async function isChatStorageReady() {
  const ttl = availability.value ? 5 * 60_000 : 30_000;
  if (availability.value !== null && Date.now() - availability.checkedAt < ttl) {
    return availability.value;
  }
  let ready = false;
  try {
    if (process.env.DATABASE_URL) {
      const result = await db.execute(
        sql`select to_regclass('public.chat_conversations') is not null and to_regclass('public.chat_messages') is not null as ready`,
      );
      ready = Boolean((result.rows ?? result)[0]?.ready);
    }
  } catch (error) {
    console.error("chat: vérification des tables impossible", error);
  }
  availability = { value: ready, checkedAt: Date.now() };
  return ready;
}

/* ------------------------------------------------------------------ */
/* Conversations                                                       */
/* ------------------------------------------------------------------ */

export async function createConversation({ pageUrl, ipHash }) {
  const token = randomBytes(24).toString("base64url");
  const [row] = await db
    .insert(chatConversations)
    .values({ tokenHash: sha256(token), pageUrl: pageUrl || null, ipHash, visitorLastSeenAt: new Date() })
    .returning();
  return { conversation: row, token };
}

export async function getConversation(id) {
  if (!isUuid(id)) return null;
  const [row] = await db.select().from(chatConversations).where(eq(chatConversations.id, id)).limit(1);
  return row || null;
}

/** Conversation du visiteur si le jeton correspond, sinon null. */
export async function getVisitorConversation(id, token) {
  if (!token || typeof token !== "string") return null;
  const row = await getConversation(id);
  if (!row) return null;
  const expected = Buffer.from(row.tokenHash, "hex");
  const given = Buffer.from(sha256(token), "hex");
  return expected.length === given.length && timingSafeEqual(expected, given) ? row : null;
}

export async function updateConversation(id, patch) {
  const [row] = await db
    .update(chatConversations)
    .set({ ...patch, updatedAt: patch.updatedAt ?? new Date() })
    .where(eq(chatConversations.id, id))
    .returning();
  return row;
}

/** Date du dernier email d'alerte à l'équipe (ne change pas l'ordre des conversations). */
export async function markNotified(id) {
  await db.update(chatConversations).set({ lastNotifiedAt: new Date() }).where(eq(chatConversations.id, id));
}

/** Ne change pas updatedAt : sert seulement à savoir si le visiteur est en ligne. */
export async function touchVisitor(id) {
  await db
    .update(chatConversations)
    .set({ visitorLastSeenAt: new Date() })
    .where(eq(chatConversations.id, id));
}

/* ------------------------------------------------------------------ */
/* Messages                                                            */
/* ------------------------------------------------------------------ */

export async function addMessage(conversationId, role, content) {
  const now = new Date();
  const [message] = await db
    .insert(chatMessages)
    .values({ conversationId, role, content, createdAt: now })
    .returning();

  const patch = { updatedAt: now };
  if (role === "visitor") {
    patch.lastVisitorMessageAt = now;
    patch.visitorLastSeenAt = now;
    // Une conversation clôturée se rouvre si le visiteur réécrit.
    patch.status = "open";
  }
  await db.update(chatConversations).set(patch).where(eq(chatConversations.id, conversationId));
  return message;
}

export async function getMessages(conversationId, afterId = 0, limit = 200) {
  return db
    .select()
    .from(chatMessages)
    .where(and(eq(chatMessages.conversationId, conversationId), gt(chatMessages.id, Number(afterId) || 0)))
    .orderBy(asc(chatMessages.id))
    .limit(limit);
}

export async function countMessages(conversationId, role) {
  const [row] = await db
    .select({ n: sql`count(*)::int` })
    .from(chatMessages)
    .where(and(eq(chatMessages.conversationId, conversationId), eq(chatMessages.role, role)));
  return row?.n ?? 0;
}

export async function countAssistantRepliesSince(date) {
  const [row] = await db
    .select({ n: sql`count(*)::int` })
    .from(chatMessages)
    .where(and(eq(chatMessages.role, "assistant"), gte(chatMessages.createdAt, date)));
  return row?.n ?? 0;
}

/* ------------------------------------------------------------------ */
/* Vue équipe                                                          */
/* ------------------------------------------------------------------ */

/**
 * Conversations récentes avec leur dernier message et le nombre de messages
 * visiteur non lus par l'équipe.
 */
export async function listConversationsForAdmin({ status = "open", limit = 100 } = {}) {
  // Noms qualifiés en clair : dans une sous-requête, Drizzle écrit « "id" » seul,
  // que Postgres lirait comme l'id du message.
  const lastMessage = sql`(
    select json_build_object('role', m.role, 'content', left(m.content, 160), 'createdAt', m.created_at)
    from chat_messages m where m.conversation_id = "chat_conversations"."id"
    order by m.id desc limit 1
  )`;
  const unread = sql`(
    select count(*)::int from chat_messages m
    where m.conversation_id = "chat_conversations"."id" and m.role = 'visitor'
      and ("chat_conversations"."admin_last_read_at" is null or m.created_at > "chat_conversations"."admin_last_read_at")
  )`;
  const total = sql`(select count(*)::int from chat_messages m where m.conversation_id = "chat_conversations"."id")`;

  const rows = await db
    .select({
      id: chatConversations.id,
      mode: chatConversations.mode,
      status: chatConversations.status,
      visitorName: chatConversations.visitorName,
      visitorEmail: chatConversations.visitorEmail,
      pageUrl: chatConversations.pageUrl,
      humanRequestedAt: chatConversations.humanRequestedAt,
      visitorLastSeenAt: chatConversations.visitorLastSeenAt,
      createdAt: chatConversations.createdAt,
      updatedAt: chatConversations.updatedAt,
      lastMessage,
      unread,
      total,
    })
    .from(chatConversations)
    .where(status === "all" ? undefined : eq(chatConversations.status, status))
    .orderBy(desc(chatConversations.updatedAt))
    .limit(limit);

  // Une conversation ouverte sans aucun message (bulle ouverte puis rien) n'intéresse pas l'équipe.
  return rows.filter((row) => row.total > 0);
}

function isUuid(value) {
  return typeof value === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value);
}
