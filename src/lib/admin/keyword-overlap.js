/**
 * Alerte « cannibalisation » de l'éditeur d'articles (règle : une recherche = une
 * seule page Suzali). Module pur et déterministe : aucune IA, aucun accès réseau.
 *
 * On compare les mots significatifs du titre (ou du mot-clé visé) avec :
 *   - les recherches tenues par une page service ;
 *   - les sujets réservés (EXCLUDED_KEYWORDS du générateur) ;
 *   - les titres des autres articles.
 * Le score est un coefficient de Dice sur les mots significatifs (0 = rien en
 * commun, 1 = mêmes mots) : à 0,6 ou plus, l'article risque de viser la même recherche.
 */

const STOPWORDS = new Set(
  `a à au aux avec ce ces cette comme comment dans de des du en entre est et il ils
  la le les leur leurs mais ne ni notre nos ou où par pas pour qu que quel quelle quels
  quelles qui sa se ses son sur ta te tes ton un une vos votre vous y d l s c n qu'
  guide complet pratique ce cet faire bien mieux plus tout tous toute toutes vs ou
  2023 2024 2025 2026 2027 b2b`.split(/\s+/),
);

/** Mots significatifs, en minuscules, sans accents ni pluriel simple. */
export function significantWords(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[’']/g, " ")
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 1 && !STOPWORDS.has(w))
    .map((w) => (w.length > 4 && w.endsWith("s") ? w.slice(0, -1) : w));
}

function overlapScore(candidateWords, referenceWords) {
  const ref = [...new Set(referenceWords)];
  const cand = new Set(candidateWords);
  if (ref.length === 0 || cand.size === 0) return 0;
  const hits = ref.filter((w) => cand.has(w)).length;
  return (2 * hits) / (ref.length + cand.size);
}

/**
 * @param {string} text titre ou mot-clé de l'article en cours
 * @param {{ services: Array<{href: string, label: string, keywords?: string[]}>,
 *           reserved?: string[],
 *           articles?: Array<{id: string, title: string, slug: string}> ,
 *           excludeId?: string }} pages
 * @returns {Array<{ kind: "service"|"reserved"|"article", label: string, href: string|null, score: number }>}
 */
export function findKeywordOverlaps(text, { services, reserved = [], articles = [], excludeId } = {}) {
  const words = significantWords(text);
  if (words.length === 0) return [];
  const results = [];

  for (const service of services) {
    const refs = [service.label, ...(service.keywords || [])];
    const score = Math.max(...refs.map((ref) => overlapScore(words, significantWords(ref))));
    if (score >= 0.6) results.push({ kind: "service", label: service.label, href: service.href, score });
  }

  for (const keyword of reserved) {
    const score = overlapScore(words, significantWords(keyword));
    if (score >= 0.7) results.push({ kind: "reserved", label: keyword, href: null, score });
  }

  for (const article of articles) {
    if (article.id === excludeId) continue;
    const score = overlapScore(words, significantWords(article.title));
    if (score >= 0.6) {
      results.push({ kind: "article", label: article.title, href: `/actualites/${article.slug}`, score });
    }
  }

  return results.sort((a, b) => b.score - a.score).slice(0, 6);
}
