/**
 * Contrôle SEO d'un article, utilisé par la liste des articles et par l'éditeur
 * (module pur : aucun accès à la base, utilisable côté serveur et navigateur).
 *
 * Règles reprises de CLAUDE.md : titre SEO de 42 caractères au plus (la page ajoute
 * « | Suzali Conseil », soit 59 au total), description de 130 à 160 caractères,
 * pas d'année dans le titre, FAQ conseillée (4 à 5 questions).
 */

export const SEO_TITLE_MAX = 42;
export const SEO_TITLE_SUFFIX = " | Suzali Conseil";
export const SERP_TITLE_MAX = 60;
export const SEO_DESCRIPTION_MIN = 130;
export const SEO_DESCRIPTION_MAX = 160;
export const FAQ_RECOMMENDED = 4;

const YEAR = /\b20\d{2}\b/;

/**
 * @param {{ title?: string, seoTitle?: string|null, seoDescription?: string|null,
 *           excerpt?: string|null, faqCount?: number }} post
 * @returns {{ level: "ok"|"warn"|"error", issues: Array<{ level: "warn"|"error", text: string }> }}
 */
export function checkSeoHealth(post) {
  const issues = [];
  const seoTitle = (post.seoTitle || "").trim();
  const description = (post.seoDescription || "").trim();
  const title = (post.title || "").trim();

  if (!seoTitle) {
    issues.push({ level: "error", text: "Titre SEO manquant : Google affichera le titre de l'article." });
  } else if (seoTitle.length > SEO_TITLE_MAX) {
    issues.push({ level: "error", text: `Titre SEO trop long (${seoTitle.length} / ${SEO_TITLE_MAX}).` });
  } else if (seoTitle.length < 25) {
    issues.push({ level: "warn", text: `Titre SEO court (${seoTitle.length} caractères) : visez 30 à 42.` });
  }

  if (!description) {
    issues.push(
      (post.excerpt || "").trim()
        ? { level: "warn", text: "Pas de description SEO : Google reprendra l'extrait." }
        : { level: "error", text: "Description SEO manquante." },
    );
  } else if (description.length < SEO_DESCRIPTION_MIN || description.length > SEO_DESCRIPTION_MAX) {
    issues.push({
      level: "error",
      text: `Description SEO de ${description.length} caractères (attendu : ${SEO_DESCRIPTION_MIN} à ${SEO_DESCRIPTION_MAX}).`,
    });
  }

  if (YEAR.test(seoTitle) || YEAR.test(title)) {
    issues.push({ level: "warn", text: "Une année figure dans le titre : à retirer, sauf mise à jour annuelle prévue." });
  }

  const faqCount = Number(post.faqCount || 0);
  if (faqCount === 0) {
    issues.push({ level: "warn", text: "Pas de FAQ (conseillé : 4 à 5 questions)." });
  } else if (faqCount < FAQ_RECOMMENDED) {
    issues.push({ level: "warn", text: `FAQ de ${faqCount} question${faqCount > 1 ? "s" : ""} (conseillé : 4 à 5).` });
  }

  if (!(post.excerpt || "").trim()) {
    issues.push({ level: "warn", text: "Pas d'extrait : la liste des actualités n'aura pas de résumé." });
  }

  const level = issues.some((i) => i.level === "error") ? "error" : issues.length ? "warn" : "ok";
  // Erreurs d'abord : la liste des articles n'affiche que le premier point.
  issues.sort((a, b) => (a.level === b.level ? 0 : a.level === "error" ? -1 : 1));
  return { level, issues };
}

/** Titre tel qu'il apparaît dans Google (même logique que la page article). */
export function serpTitle({ seoTitle, title }) {
  const base = (seoTitle || "").trim() || (title || "").trim();
  return base ? `${base}${SEO_TITLE_SUFFIX}` : "";
}

/** Description telle qu'elle apparaît dans Google (même repli que la page article). */
export function serpDescription({ seoDescription, excerpt }) {
  return (
    (seoDescription || "").trim() ||
    (excerpt || "").trim() ||
    "Découvrez les conseils et analyses B2B de Suzali Conseil."
  );
}

/** Nombre de questions valides d'une FAQ stockée ([{ question, answer }]). */
export function faqCount(faq) {
  return Array.isArray(faq) ? faq.filter((item) => item && item.question && item.answer).length : 0;
}
