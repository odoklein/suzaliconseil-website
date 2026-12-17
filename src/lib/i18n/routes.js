/**
 * Pages du site qui existent en français ET en anglais.
 *
 * Source unique pour : le sélecteur FR | EN, les liens internes des pages
 * anglaises, les balises hreflang et le sitemap. Une page absente d'ici
 * (articles, mentions légales, admin, portail) n'existe qu'en français.
 *
 * Fichier sans dépendance Next.js : testé avec `npm test`.
 */

export const LOCALES = ["fr", "en"];
export const DEFAULT_LOCALE = "fr";

export const ROUTE_PAIRS = [
  { fr: "/", en: "/en" },
  { fr: "/services", en: "/en/services" },
  { fr: "/services/commercial", en: "/en/services/sales" },
  { fr: "/services/digital", en: "/en/services/digital" },
  { fr: "/services/digital/branding-identite", en: "/en/services/digital/branding" },
  { fr: "/services/digital/developpement-automatisation", en: "/en/services/digital/development-automation" },
  { fr: "/services/digital/seo-acquisition", en: "/en/services/digital/seo-acquisition" },
  { fr: "/services/digital/sites-web-ecommerce", en: "/en/services/digital/websites-ecommerce" },
  { fr: "/services/digital/strategie-digitale", en: "/en/services/digital/digital-strategy" },
  { fr: "/services/agence-generation-de-leads-paris", en: "/en/services/lead-generation-agency-paris" },
  { fr: "/services/campagnes-email-sms-b2b", en: "/en/services/b2b-email-sms-campaigns" },
  { fr: "/services/fichier-prospection-b2b", en: "/en/services/b2b-prospect-database" },
  { fr: "/services/generation-leads-b2b", en: "/en/services/b2b-lead-generation" },
  { fr: "/services/marketing-b2b-externalise", en: "/en/services/outsourced-b2b-marketing" },
  { fr: "/services/outbound-marketing-b2b", en: "/en/services/b2b-outbound-marketing" },
  { fr: "/services/prise-rendez-vous-b2b", en: "/en/services/b2b-appointment-setting" },
  { fr: "/services/prospection-commerciale-externalisee", en: "/en/services/outsourced-sales-prospecting" },
  { fr: "/services/qualification-leads-b2b", en: "/en/services/b2b-lead-qualification" },
  { fr: "/services/teleprospection-b2b", en: "/en/services/b2b-telemarketing" },
  { fr: "/services/vente-marque-blanche", en: "/en/services/white-label-sales" },
  { fr: "/offres", en: "/en/pricing" },
  { fr: "/contact", en: "/en/contact" },
  { fr: "/equipe", en: "/en/team" },
  { fr: "/etudes-de-cas", en: "/en/case-studies" },
  { fr: "/carrieres", en: "/en/careers" },
  { fr: "/suzalink-crm", en: "/en/suzalink-crm" },
];

const HOME = { fr: "/", en: "/en" };

/** Chemin sans paramètres, sans ancre et sans slash final (« / » reste « / »). */
function cleanPath(path) {
  const bare = String(path || "/").split(/[?#]/)[0];
  return bare.length > 1 ? bare.replace(/\/+$/, "") || "/" : "/";
}

/** "en" pour /en et /en/…, sinon "fr". */
export function localeFromPath(pathname) {
  const path = cleanPath(pathname);
  return path === "/en" || path.startsWith("/en/") ? "en" : "fr";
}

/** La paire { fr, en } d'une page, cherchée par son chemin dans l'une ou l'autre langue. */
export function alternatesFor(path) {
  const clean = cleanPath(path);
  return ROUTE_PAIRS.find((pair) => pair.fr === clean || pair.en === clean) ?? null;
}

/**
 * Lien interne écrit en chemin français → chemin dans `locale`.
 * Sans version anglaise : le chemin français en "fr", l'accueil anglais en "en".
 * L'ancre (#…) est conservée.
 */
export function localizedPath(frPath, locale) {
  const hash = String(frPath).includes("#") ? `#${String(frPath).split("#")[1]}` : "";
  const clean = cleanPath(frPath);
  if (locale === DEFAULT_LOCALE) return `${clean}${hash}`;
  const pair = ROUTE_PAIRS.find((p) => p.fr === clean);
  return pair ? `${pair[locale]}${hash}` : HOME[locale];
}

/** Page courante (dans n'importe quelle langue) → la même page dans `targetLocale`, sinon son accueil. */
export function switchPath(pathname, targetLocale) {
  // Next.js internal routes (e.g. /_not-found, the prerendered 404) are not pages of the site.
  if (cleanPath(pathname).startsWith("/_")) return HOME[targetLocale];
  const pair = alternatesFor(pathname);
  if (pair) return pair[targetLocale];
  if (localeFromPath(pathname) === targetLocale) return cleanPath(pathname);
  return HOME[targetLocale];
}
