/**
 * « Articles similaires » en bas d'un article.
 *
 * Le bloc ne montrait que les derniers articles publiés : dès que trois
 * nouveaux articles sortaient, les précédents ne recevaient plus de lien que
 * depuis /actualites. On choisit donc d'abord les articles qui traitent du même
 * sujet, puis on complète avec les derniers de la même thématique.
 *
 * Volontairement absents tant que la fusion n'est pas décidée (CLAUDE.md, T1) :
 * « agence de génération de leads : comment bien choisir » et « industrie ».
 */

import { cleanSlug } from "./post-slug.js";

const PRIX = "prix-d-une-agence-de-prospection-b2b-combien-compter";
const FORFAIT = "forfait-ou-paiement-au-rendez-vous-quel-modele-choisir";
const COMPARATIF = "agences-de-prospection-b2b-en-france-le-comparatif";
const VRAI_COUT = "internaliser-ou-externaliser-sa-prospection-le-vrai-cout";
const STRATEGIE_OUTBOUND = "strategie-outbound-b2b-reussir-sa-prospection-commerciale";

/** slug sans suffixe aléatoire ni année -> articles à proposer en premier (3 au plus) */
const RELATED_BY_SLUG = {
  [PRIX]: [FORFAIT, COMPARATIF, VRAI_COUT],
  [FORFAIT]: [PRIX, COMPARATIF, VRAI_COUT],
  [COMPARATIF]: [FORFAIT, PRIX, VRAI_COUT],
  [VRAI_COUT]: [COMPARATIF, FORFAIT, PRIX],
  "agence-outbound-vs-inbound-quand-choisir": [COMPARATIF, STRATEGIE_OUTBOUND],
  "prospection-commerciale-pme-les-strategies-incontournables": [VRAI_COUT, FORFAIT],
  "lead-qualifie-mql-sql-definitions-et-criteres-de-qualification": [FORFAIT],
};

/**
 * @param {{ slug: string, topic?: string | null }} current article affiché
 * @param {{ slug: string, topic?: string | null }[]} published articles publiés, du plus récent au plus ancien
 * @param {Record<string, string>} [merged] articles fusionnés (redirigés) : jamais proposés
 */
export function pickRelatedPosts(current, published, merged = {}, count = 3) {
  const candidates = published.filter((p) => p.slug !== current.slug && !(p.slug in merged));
  const chosen = (RELATED_BY_SLUG[cleanSlug(current.slug)] ?? [])
    .map((slug) => candidates.find((p) => cleanSlug(p.slug) === slug))
    .filter(Boolean);
  const topic = current.topic || "commercial";
  const latest = candidates.filter((p) => p.topic === topic && !chosen.includes(p));
  return [...chosen, ...latest].slice(0, count);
}
