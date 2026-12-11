import { db } from "./db.js";
import { posts, contentGeneratorSettings } from "../db/schema.js";
import { eq, isNotNull, sql } from "drizzle-orm";
import { generateArticle } from "./ai-writer.js";
import { notifyArticlePublished } from "./indexnow.js";
import { uniquePostSlug } from "./post-slug-db.js";
import { dbAttemptStore } from "./article-attempts-db.js";

/*
 * Accès réels à la base et à Mistral pour la génération d'articles automatiques,
 * injectés dans la logique testable de article-cron.js. Partagés par la route
 * /api/cron/generate-article ET par le bouton « Générer maintenant » de l'admin :
 * les deux passent par les mêmes contrôles (cadence hebdomadaire, cible inédite,
 * plafond d'essais), donc l'admin ne peut plus contourner la règle « 1 par semaine ».
 */

// Valeurs utilisées quand aucune ligne de réglages n'existe et qu'on ne doit rien écrire (dryRun).
export const DEFAULT_SETTINGS = { id: null, lastRunAt: null, tone: "expert", autoPublish: "true" };

/** Les accès réels à la base et à Mistral, injectés dans la logique testable (article-cron.js). */
export const articleCronDeps = {
  async loadSettings({ createIfMissing }) {
    let [settings] = await db.select().from(contentGeneratorSettings).limit(1);
    if (!settings && createIfMissing) {
      const [inserted] = await db
        .insert(contentGeneratorSettings)
        .values({ frequencyPerWeek: "3", tone: "expert", autoPublish: "true" })
        .returning();
      settings = inserted;
    }
    return settings || DEFAULT_SETTINGS;
  },

  async loadTargeting() {
    const recentPosts = await db.select({ title: posts.title }).from(posts).orderBy(sql`created_at DESC`).limit(30);
    const targetedPosts = await db
      .select({ targetKeyword: posts.targetKeyword })
      .from(posts)
      .where(isNotNull(posts.targetKeyword));
    return {
      recentTitles: recentPosts.map((p) => p.title).join(" | "),
      usedKeywords: new Set(
        targetedPosts.map((p) => (p.targetKeyword || "").toLowerCase()).filter(Boolean),
      ),
    };
  },

  attemptStore: dbAttemptStore,

  generate: (args) => generateArticle(args),

  async publish({ article, settings, now }) {
    const autoPublish = settings.autoPublish === "true";
    const [post] = await db
      .insert(posts)
      .values({
        title: article.title,
        slug: await uniquePostSlug(article.slug),
        excerpt: article.excerpt,
        seoTitle: article.seoTitle,
        seoDescription: article.seoDescription,
        content: article.content,
        coverImageUrl: null,
        publishedAt: autoPublish ? now : null,
        source: "auto",
        topic: article.topic || "commercial",
        targetKeyword: article.targetKeyword,
        metaKeywords: article.metaKeywords,
        faq: article.faq,
      })
      .returning();

    await db
      .update(contentGeneratorSettings)
      .set({ lastRunAt: now, updatedAt: now })
      .where(eq(contentGeneratorSettings.id, settings.id));

    if (autoPublish) {
      // Best-effort : ne bloque jamais la réponse du cron si IndexNow est down.
      notifyArticlePublished(post.slug).catch(() => {});
    }
    return post;
  },
};
