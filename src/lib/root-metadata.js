import { DEFAULT_OG_IMAGE, SITE_URL } from "./seo";

const baseUrl = SITE_URL;

// Valeurs par défaut, utilisées seulement par les pages sans métadonnées
// propres (404). Pas de canonical ici : hérité, il pointait la 404 et toute
// page oubliée vers l'accueil. Chaque page déclare le sien (lib/seo.js).
export const frRootMetadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Agence de prospection B2B en France | Suzali Conseil",
    template: "%s | Suzali Conseil",
  },
  description:
    "Suzali Conseil, agence de prospection B2B : génération de leads, prise de rendez-vous qualifiés et acquisition digitale en France. Réservez un appel.",
  keywords: [
    "conseil stratégie",
    "management commercial",
    "transformation digitale",
    "génération de leads b2b",
    "prospection commerciale",
    "agence seo",
    "développement web",
  ],
  authors: [{ name: "Suzali Conseil" }],
  creator: "Suzali Conseil",
  publisher: "Suzali Conseil",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "Agence de prospection B2B en France | Suzali Conseil",
    description:
      "Génération de leads, prise de rendez-vous qualifiés et acquisition digitale pour les entreprises B2B en France.",
    siteName: "Suzali Conseil",
    images: [DEFAULT_OG_IMAGE],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agence de prospection B2B en France | Suzali Conseil",
    description:
      "Génération de leads, prise de rendez-vous qualifiés et acquisition digitale pour les entreprises B2B en France.",
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};


// Équivalent anglais, pour src/app/(en)/en/layout.jsx.
const EN_DESCRIPTION =
  "Lead generation, qualified meetings and digital acquisition for B2B companies in France.";

export const enRootMetadata = {
  ...frRootMetadata,
  title: {
    default: "B2B prospecting agency in France | Suzali Conseil",
    template: "%s | Suzali Conseil",
  },
  description:
    "Suzali Conseil, B2B prospecting agency: lead generation, qualified meetings with decision-makers and digital acquisition in France. Book a call.",
  keywords: undefined,
  openGraph: {
    ...frRootMetadata.openGraph,
    title: "B2B prospecting agency in France | Suzali Conseil",
    description: EN_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    ...frRootMetadata.twitter,
    title: "B2B prospecting agency in France | Suzali Conseil",
    description: EN_DESCRIPTION,
  },
};
