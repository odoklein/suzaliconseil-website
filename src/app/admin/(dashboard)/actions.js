"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "../../../lib/db";
import { posts, contentGeneratorSettings, leads, contacts } from "../../../db/schema";
import { generateFeaturedImage } from "../../../lib/featured-image.js";
import { slugFromTitle } from "../../../lib/post-slug.js";
import { uniquePostSlug } from "../../../lib/post-slug-db.js";
import { parseFaqFromForm } from "../../../lib/post-faq.js";
import { getAdminSession } from "../../../lib/admin-auth";
import { runArticleCron } from "../../../lib/article-cron.js";
import { articleCronDeps } from "../../../lib/article-cron-deps.js";
import { EXCLUDED_KEYWORDS } from "../../../lib/ai-writer.js";
import { SERVICES as SERVICE_LINKS } from "../../../lib/internal-links.js";
import { SEO_TITLE_MAX, SEO_DESCRIPTION_MIN, SEO_DESCRIPTION_MAX } from "../../../lib/admin/seo-health.js";
import { findKeywordOverlaps } from "../../../lib/admin/keyword-overlap.js";
import { listArticleTitles, getInquiry, INQUIRY_STATUSES } from "../../../lib/admin/queries.js";
import { suggestSeo, suggestFaq, draftInquiryReply, isAiAssistConfigured } from "../../../lib/admin/ai-assist.js";

// Chaque action vérifie la session côté serveur : la protection de la page ne suffit pas,
// une action serveur peut être appelée directement.
const UNAUTHORIZED = { ok: false, error: "Session expirée : reconnectez-vous." };
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/**
 * Les pages /actualites/<slug> sont générées une fois et gardées en cache :
 * sans ce rafraîchissement, une modification faite dans l'admin n'apparaissait
 * qu'au déploiement suivant.
 */
function revalidateArticle(slug) {
  revalidatePath("/admin", "layout");
  revalidatePath("/actualites");
  revalidatePath("/sitemap.xml");
  if (slug) revalidatePath(`/actualites/${slug}`);
}

const text = (formData, name) => formData.get(name)?.toString()?.replace(/\r\n/g, "\n").trim() ?? "";

/* ------------------------------------------------------------------ Articles */

/**
 * Crée ou modifie un article depuis l'éditeur (un seul formulaire pour tout).
 * intent : "save" (enregistrer), "publish" (enregistrer et mettre en ligne),
 * "unpublish" (enregistrer et retirer du site).
 * L'adresse (slug) est fixée à la création et ne change jamais ensuite.
 */
export async function saveArticle(_prevState, formData) {
  if (!(await getAdminSession())) return UNAUTHORIZED;

  const postId = text(formData, "postId");
  const intent = ["save", "publish", "unpublish"].includes(text(formData, "intent")) ? text(formData, "intent") : "save";
  const title = text(formData, "title").replace(/\s+/g, " ");
  const content = text(formData, "content");
  const excerpt = text(formData, "excerpt").replace(/\s+/g, " ") || null;
  const seoTitle = text(formData, "seoTitle").replace(/\s+/g, " ") || null;
  const seoDescription = text(formData, "seoDescription").replace(/\s+/g, " ") || null;
  const topic = text(formData, "topic") === "digital" ? "digital" : "commercial";

  const fieldErrors = {};
  if (!title) fieldErrors.title = "Le titre est obligatoire.";
  else if (title.length > 120) fieldErrors.title = "Le titre dépasse 120 caractères.";
  if (!content) fieldErrors.content = "Le contenu est obligatoire.";
  if (seoTitle && seoTitle.length > SEO_TITLE_MAX) fieldErrors.seoTitle = `Le titre SEO dépasse ${SEO_TITLE_MAX} caractères.`;
  if (seoDescription && (seoDescription.length < SEO_DESCRIPTION_MIN || seoDescription.length > SEO_DESCRIPTION_MAX)) {
    fieldErrors.seoDescription = `La description SEO doit faire entre ${SEO_DESCRIPTION_MIN} et ${SEO_DESCRIPTION_MAX} caractères (actuellement ${seoDescription.length}).`;
  }
  const { faq, error: faqError } = parseFaqFromForm(formData);
  if (faqError) fieldErrors.faq = faqError;
  if (Object.keys(fieldErrors).length > 0) {
    return { ok: false, error: "Certains champs sont à corriger.", fieldErrors };
  }

  const now = new Date();

  // Création
  if (!postId) {
    const slug = await uniquePostSlug(slugFromTitle(title));
    let coverImageUrl = null;
    let imageWarning = null;
    if (formData.get("generateImage") === "true") {
      try {
        coverImageUrl = await generateFeaturedImage(title, slug, excerpt || "", content);
      } catch (err) {
        console.error("Featured image generation failed:", err);
        imageWarning = "l'image de couverture n'a pas pu être générée";
      }
    }
    const [created] = await db
      .insert(posts)
      .values({
        title,
        slug,
        excerpt,
        seoTitle,
        seoDescription,
        content,
        coverImageUrl,
        publishedAt: intent === "publish" ? now : null,
        source: "manual",
        topic,
        faq,
      })
      .returning({ id: posts.id, slug: posts.slug });
    revalidateArticle(created.slug);
    const notice = intent === "publish" ? "cree-en-ligne" : "cree";
    redirect(`/admin/articles/${created.id}?ok=${notice}${imageWarning ? "&image=echec" : ""}`);
  }

  if (!UUID.test(postId)) return { ok: false, error: "Article introuvable." };
  const [current] = await db
    .select({ slug: posts.slug, publishedAt: posts.publishedAt })
    .from(posts)
    .where(eq(posts.id, postId))
    .limit(1);
  if (!current) return { ok: false, error: "Article introuvable." };

  // La date de publication d'origine est conservée : seule une première mise en ligne la fixe.
  let publishedAt = current.publishedAt;
  if (intent === "publish" && !publishedAt) publishedAt = now;
  if (intent === "unpublish") publishedAt = null;

  await db
    .update(posts)
    .set({ title, content, excerpt, seoTitle, seoDescription, topic, faq, publishedAt, updatedAt: now })
    .where(eq(posts.id, postId));
  revalidateArticle(current.slug);

  const messages = {
    save: publishedAt ? "Modifications enregistrées. La page en ligne est à jour." : "Brouillon enregistré.",
    publish: "Article enregistré et mis en ligne.",
    unpublish: "Article retiré du site : son adresse renvoie maintenant une page introuvable.",
  };
  return { ok: true, message: messages[intent], published: Boolean(publishedAt), savedAt: now.toISOString() };
}

/**
 * Supprime un BROUILLON. Un article en ligne ne peut pas être supprimé d'ici :
 * son adresse est peut-être indexée, il faut le fusionner et poser une redirection 301.
 */
export async function deleteDraft(_prevState, formData) {
  if (!(await getAdminSession())) return UNAUTHORIZED;
  const postId = text(formData, "postId");
  if (!UUID.test(postId)) return { ok: false, error: "Article introuvable." };
  const [current] = await db
    .select({ publishedAt: posts.publishedAt })
    .from(posts)
    .where(eq(posts.id, postId))
    .limit(1);
  if (!current) return { ok: false, error: "Article introuvable." };
  if (current.publishedAt) {
    return { ok: false, error: "Un article en ligne ne se supprime pas : retirez-le du site d'abord, ou demandez une fusion avec redirection." };
  }
  await db.delete(posts).where(eq(posts.id, postId));
  revalidatePath("/admin", "layout");
  redirect("/admin/articles?ok=supprime");
}

/* ------------------------------------------------------------------ Demandes */

export async function updateInquiryStatus(_prevState, formData) {
  if (!(await getAdminSession())) return UNAUTHORIZED;
  const type = text(formData, "type");
  const id = text(formData, "id");
  const status = text(formData, "status");
  if (!UUID.test(id) || !INQUIRY_STATUSES.includes(status)) return { ok: false, error: "Demande introuvable." };
  if (type === "lead") await db.update(leads).set({ status }).where(eq(leads.id, id));
  else if (type === "contact") await db.update(contacts).set({ status }).where(eq(contacts.id, id));
  else return { ok: false, error: "Demande introuvable." };
  revalidatePath("/admin", "layout");
  return { ok: true, status };
}

/* ---------------------------------------------------------------- Générateur */

export async function updateGeneratorSettings(_prevState, formData) {
  if (!(await getAdminSession())) return UNAUTHORIZED;
  const tone = ["expert", "accessible", "professional"].includes(text(formData, "tone")) ? text(formData, "tone") : "expert";
  const autoPublish = formData.get("autoPublish") === "true" ? "true" : "false";

  const [row] = await db.select().from(contentGeneratorSettings).limit(1);
  if (row) {
    await db
      .update(contentGeneratorSettings)
      .set({ tone, autoPublish, updatedAt: new Date() })
      .where(eq(contentGeneratorSettings.id, row.id));
  } else {
    await db.insert(contentGeneratorSettings).values({ frequencyPerWeek: "1", tone, autoPublish });
  }
  revalidatePath("/admin/generateur");
  return { ok: true, message: "Réglages enregistrés." };
}

/**
 * « Générer maintenant » : passe par EXACTEMENT les mêmes contrôles que la génération
 * automatique (1 article par semaine, cible inédite, 3 essais par 24 h). L'admin ne peut
 * donc plus publier plusieurs articles automatiques d'affilée.
 */
export async function generateNow() {
  if (!(await getAdminSession())) return UNAUTHORIZED;
  try {
    const { status, body } = await runArticleCron({ dryRun: false, deps: articleCronDeps });
    revalidatePath("/admin", "layout");
    revalidatePath("/actualites");
    if (status === 503) return { ok: false, error: body.error || "Génération en pause." };
    if (body.skipped) return { ok: false, error: body.reason };
    return {
      ok: true,
      message: body.published ? "Article généré et mis en ligne." : "Article généré (brouillon, à relire avant publication).",
      postId: body.postId,
    };
  } catch (error) {
    console.error("Admin generateNow failed:", error);
    return { ok: false, error: `La génération a échoué : ${error.message || "erreur inconnue"}.` };
  }
}

/* ---------------------------------------------------------------- Aide IA */

const AI_OFF = { ok: false, error: "L'aide IA n'est pas configurée (clé MISTRAL_API_KEY absente)." };

export async function suggestSeoAction({ title, content }) {
  if (!(await getAdminSession())) return UNAUTHORIZED;
  if (!isAiAssistConfigured()) return AI_OFF;
  try {
    const { options, rejected } = await suggestSeo({ title: String(title || ""), content: String(content || "") });
    if (options.length === 0) {
      return { ok: false, error: "Aucune proposition ne respectait les longueurs et la règle « aucun chiffre inventé ». Réessayez." };
    }
    return { ok: true, options, rejected };
  } catch (error) {
    return { ok: false, error: error.message || "L'aide IA a échoué." };
  }
}

export async function suggestFaqAction({ title, content, existing }) {
  if (!(await getAdminSession())) return UNAUTHORIZED;
  if (!isAiAssistConfigured()) return AI_OFF;
  try {
    const { items, rejected } = await suggestFaq({
      title: String(title || ""),
      content: String(content || ""),
      existing: Array.isArray(existing) ? existing.slice(0, 8) : [],
    });
    if (items.length === 0) return { ok: false, error: "Aucune question exploitable : réessayez." };
    return { ok: true, items, rejected };
  } catch (error) {
    return { ok: false, error: error.message || "L'aide IA a échoué." };
  }
}

const SERVICES_FOR_OVERLAP = Object.values(SERVICE_LINKS)
  .filter(([href]) => href.startsWith("/services/"))
  .map(([href, label]) => ({ href, label }));

/** Alerte cannibalisation (déterministe, sans IA). */
export async function checkOverlapAction({ title, postId }) {
  if (!(await getAdminSession())) return UNAUTHORIZED;
  const value = String(title || "").slice(0, 200);
  if (!value.trim()) return { ok: true, overlaps: [] };
  const articles = await listArticleTitles();
  const overlaps = findKeywordOverlaps(value, {
    services: SERVICES_FOR_OVERLAP,
    reserved: EXCLUDED_KEYWORDS,
    articles,
    excludeId: postId || undefined,
  });
  return { ok: true, overlaps };
}

export async function draftReplyAction({ type, id }) {
  if (!(await getAdminSession())) return UNAUTHORIZED;
  if (!isAiAssistConfigured()) return AI_OFF;
  if (!UUID.test(String(id || ""))) return { ok: false, error: "Demande introuvable." };
  const inquiry = await getInquiry(type, id);
  if (!inquiry) return { ok: false, error: "Demande introuvable." };
  try {
    return { ok: true, ...(await draftInquiryReply(inquiry)) };
  } catch (error) {
    return { ok: false, error: error.message || "L'aide IA a échoué." };
  }
}
