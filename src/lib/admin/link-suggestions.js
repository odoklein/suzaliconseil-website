import { SERVICES } from "../internal-links.js";

/**
 * Suggestions de liens internes pour l'éditeur d'articles (module pur, déterministe).
 *
 * Pour chaque page service pas encore liée dans le texte, on cherche une phrase de
 * l'article qui contient une de ses expressions : c'est l'endroit naturel où poser
 * le lien, avec une ancre descriptive (jamais « cliquez ici »). Rien n'est inséré
 * automatiquement : l'éditeur affiche la phrase et le code du lien à copier.
 */

/** Expressions qui appellent un lien vers chaque page service (minuscules, avec accents). */
const TRIGGERS = [
  ["externalisee", ["prospection commerciale externalisée", "externaliser sa prospection", "externaliser la prospection"]],
  ["generationLeads", ["génération de leads", "générer des leads"]],
  ["marketingExternalise", ["marketing b2b externalisé", "marketing externalisé"]],
  ["teleprospection", ["téléprospection", "prospection téléphonique", "appels sortants"]],
  ["priseRdv", ["prise de rendez-vous", "prendre des rendez-vous", "rendez-vous qualifiés"]],
  ["outbound", ["outbound"]],
  ["marqueBlanche", ["force de vente externalisée", "marque blanche"]],
  ["fichier", ["fichier de prospection", "base de données de prospects", "fichier de contacts"]],
  ["qualification", ["qualification de leads", "qualifier les leads", "qualifier un lead", "lead qualifié"]],
  ["campagnes", ["campagne emailing", "campagnes email", "cold emailing", "campagne sms"]],
  ["seoAcquisition", ["référencement naturel", "seo", "acquisition digitale"]],
  ["sitesWeb", ["site web", "site e-commerce", "site internet"]],
  ["branding", ["identité visuelle", "branding"]],
  ["automatisation", ["automatisation", "intelligence artificielle"]],
];

const decode = (html) =>
  String(html || "")
    .replace(/<\/(p|h[1-6]|li|td|th|div|blockquote)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#39;|&rsquo;/g, "’")
    .replace(/&quot;/g, '"')
    .replace(/[ \t]+/g, " ");

function sentences(text) {
  return text
    .split(/\n+|(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 20);
}

function containsPhrase(sentence, phrase) {
  const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[^\\p{L}])${escaped}([^\\p{L}]|$)`, "iu").test(sentence);
}

/**
 * @param {string} contentHtml contenu HTML de l'article
 * @param {number} [max]
 * @returns {Array<{ href: string, label: string, phrase: string, sentence: string, snippet: string }>}
 */
export function suggestInternalLinks(contentHtml, max = 5) {
  const html = String(contentHtml || "");
  const all = sentences(decode(html));
  const suggestions = [];

  for (const [key, phrases] of TRIGGERS) {
    const service = SERVICES[key];
    if (!service) continue;
    const [href, label] = service;
    if (html.includes(`href="${href}"`) || html.includes(`href="https://suzaliconseil.com${href}"`)) continue;

    let found = null;
    for (const phrase of phrases) {
      const sentence = all.find((s) => containsPhrase(s, phrase));
      if (sentence) {
        const match = sentence.match(new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "iu"));
        found = { phrase: match ? match[0] : phrase, sentence };
        break;
      }
    }
    if (!found) continue;

    suggestions.push({
      href,
      label,
      phrase: found.phrase,
      sentence: found.sentence.length > 220 ? `${found.sentence.slice(0, 217)}…` : found.sentence,
      snippet: `<a href="${href}">${found.phrase}</a>`,
    });
    if (suggestions.length >= max) break;
  }
  return suggestions;
}
