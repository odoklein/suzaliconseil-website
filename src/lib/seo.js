import { alternatesFor } from "./i18n/routes.js";

const SITE_URL = "https://suzaliconseil.com";
const SITE_NAME = "Suzali Conseil";

function normalizePath(path = "/") {
  if (!path || path === "/") return "/";
  return `/${path.replace(/^\/+|\/+$/g, "")}`;
}

/** URL absolue d'un chemin du site (l'accueil = le domaine nu). */
function absoluteUrl(path) {
  const normalizedPath = normalizePath(path);
  return normalizedPath === "/" ? SITE_URL : `${SITE_URL}${normalizedPath}`;
}

/** hreflang fr / en / x-default (= français) pour une page qui existe dans les deux langues. */
function languageAlternates(path) {
  const pair = alternatesFor(normalizePath(path));
  if (!pair) return undefined;
  return {
    fr: absoluteUrl(pair.fr),
    en: absoluteUrl(pair.en),
    "x-default": absoluteUrl(pair.fr),
  };
}

function createOgImage(title, theme = "commercial") {
  return {
    url: `${SITE_URL}/api/og?title=${encodeURIComponent(title)}&theme=${theme}`,
    width: 1200,
    height: 630,
    alt: `${title} — ${SITE_NAME}`,
  };
}

const DEFAULT_OG_IMAGE = createOgImage(SITE_NAME);

export function createPageMetadata({
  title,
  description,
  path,
  type = "website",
  keywords,
  theme = "commercial",
  robots,
  locale = "fr",
}) {
  const canonical = absoluteUrl(path);
  const languages = languageAlternates(path);
  const image = createOgImage(title, theme);

  return {
    title: { absolute: title },
    description,
    keywords,
    alternates: { canonical, ...(languages ? { languages } : {}) },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: SITE_NAME,
      images: [image],
      locale: locale === "en" ? "en_US" : "fr_FR",
      type,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
    ...(robots ? { robots } : {}),
  };
}

export {
  createOgImage,
  DEFAULT_OG_IMAGE,
  normalizePath,
  SITE_NAME,
  SITE_URL,
};
