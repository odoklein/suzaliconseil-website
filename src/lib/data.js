import { localizedPath } from "./i18n/routes.js";

// Menu en anglais : mêmes entrées (par id), textes traduits ; liens via la table FR ↔ EN.
const EN_MENU = {
  "commercial-uuid": { title: "Sales", description: "Improve your sales performance." },
  c0: { title: "Outsourced prospecting", description: "A dedicated team to run and steer your prospecting." },
  c1: { title: "B2B lead generation", description: "Targeted, qualified prospects for your pipeline." },
  c9: { title: "Lead generation agency in Paris", description: "Lead generation focused on Paris and the Île-de-France region." },
  c2: { title: "B2B telemarketing", description: "Direct contact and getting past gatekeepers." },
  c3: { title: "B2B appointment setting", description: "Fill your calendar with qualified meetings." },
  c4: { title: "B2B outbound marketing", description: "Proactive multichannel acquisition strategies." },
  c10: { title: "Outsourced B2B marketing", description: "A dedicated team for your outbound, content and SEO." },
  c5: { title: "White-label sales", description: "Hand your sales over to our dedicated experts." },
  c6: { title: "B2B prospect database", description: "Targeted, verified contacts ready to use." },
  c7: { title: "B2B lead qualification", description: "Scoring, calls and a clean handover in your CRM." },
  c8: { title: "B2B email and SMS campaigns", description: "Segmented sequences and measurable follow-ups." },
  "digital-uuid": { title: "Digital", description: "Grow your online visibility." },
  d1: { title: "Full digital strategy", description: "A complete approach driven by performance and return on investment." },
  d2: { title: "Websites & e-commerce", description: "Fast interfaces built for conversion." },
  d3: { title: "SEO & digital campaigns", description: "SEO, Google Ads and social ads working together." },
  d4: { title: "Branding & visual identity", description: "A consistent, professional and memorable brand image." },
  d5: { title: "Development & automation", description: "Full-stack development and AI tools to simplify your growth." },
};

function translate(item, locale) {
  const href = localizedPath(item.href, locale);
  return locale === "en" ? { ...item, ...EN_MENU[item.id], href } : { ...item, href };
}

export async function getMegaMenuData(locale = "fr") {
  return MENU.map((group) => ({
    ...translate({ ...group, href: `/services/${group.slug}` }, locale),
    subServices: group.subServices.map((item) => translate(item, locale)),
  }));
}

// Static data matching the user's provided database screenshot
const MENU = [
    {
      id: "commercial-uuid",
      title: "Commercial",
      slug: "commercial",
      description: "Améliorez votre performance de vente.",
      subServices: [
        {
          id: "c0",
          title: "Prospection externalisée",
          slug: "prospection-commerciale-externalisee",
          href: "/services/prospection-commerciale-externalisee",
          description: "Une équipe dédiée pour exécuter et piloter votre prospection.",
        },
        {
          id: "c1",
          title: "Génération de Leads B2B",
          slug: "generation-leads-b2b",
          href: "/services/generation-leads-b2b",
          description: "Prospects ciblés et qualifiés pour votre pipeline.",
        },
        {
          id: "c9",
          title: "Agence de leads à Paris",
          slug: "agence-generation-de-leads-paris",
          href: "/services/agence-generation-de-leads-paris",
          description: "Génération de leads ciblée sur Paris et l'Île-de-France.",
        },
        {
          id: "c2",
          title: "Téléprospection B2B",
          slug: "teleprospection-b2b",
          href: "/services/teleprospection-b2b",
          description: "Prise de contact directe et passage de barrages.",
        },
        {
          id: "c3",
          title: "Prise de Rendez-vous B2B",
          slug: "prise-rendez-vous-b2b",
          href: "/services/prise-rendez-vous-b2b",
          description: "Remplissez votre agenda avec des RDV qualifiés.",
        },
        {
          id: "c4",
          title: "Outbound Marketing B2B",
          slug: "outbound-marketing-b2b",
          href: "/services/outbound-marketing-b2b",
          description: "Stratégies proactives d'acquisition multicanale.",
        },
        {
          id: "c10",
          title: "Marketing B2B externalisé",
          slug: "marketing-b2b-externalise",
          href: "/services/marketing-b2b-externalise",
          description: "Une équipe dédiée pour votre outbound, contenu et SEO.",
        },
        {
          id: "c5",
          title: "Vente en Marque Blanche",
          slug: "vente-marque-blanche",
          href: "/services/vente-marque-blanche",
          description: "Déléguez vos ventes à nos experts dédiés.",
        },
        {
          id: "c6",
          title: "Fichier de prospection B2B",
          slug: "fichier-prospection-b2b",
          href: "/services/fichier-prospection-b2b",
          description: "Des contacts ciblés, vérifiés et prêts à activer.",
        },
        {
          id: "c7",
          title: "Qualification de leads B2B",
          slug: "qualification-leads-b2b",
          href: "/services/qualification-leads-b2b",
          description: "Scoring, appels et transmission claire dans votre CRM.",
        },
        {
          id: "c8",
          title: "Campagnes email et SMS B2B",
          slug: "campagnes-email-sms-b2b",
          href: "/services/campagnes-email-sms-b2b",
          description: "Des séquences segmentées et des relances mesurables.",
        },
      ],
    },
    {
      id: "digital-uuid",
      title: "Digital",
      slug: "digital",
      description: "Développez votre visibilité en ligne.",
      subServices: [
        {
          id: "d1",
          title: "Stratégie digitale complète",
          slug: "strategie-digitale",
          href: "/services/digital/strategie-digitale",
          description:
            "Une approche globale orientée performance et retour sur investissement.",
        },
        {
          id: "d2",
          title: "Sites web & e-commerce",
          slug: "sites-ecommerce",
          href: "/services/digital/sites-web-ecommerce",
          description:
            "Des interfaces performantes et optimisées pour la conversion.",
        },
        {
          id: "d3",
          title: "SEO & campagnes digitales",
          slug: "seo-ads",
          href: "/services/digital/seo-acquisition",
          description:
            "Référencement naturel, Google Ads et Social Ads intégrés.",
        },
        {
          id: "d4",
          title: "Branding & identité visuelle",
          slug: "branding",
          href: "/services/digital/branding-identite",
          description:
            "Une image de marque cohérente, professionnelle et mémorable.",
        },
        {
          id: "d5",
          title: "Développement & automatisation",
          slug: "dev-automation",
          href: "/services/digital/developpement-automatisation",
          description:
            "Développement full-stack et outils IA pour simplifier votre croissance.",
        },
      ],
    },
  ];
