/*
 * L'offre de démarrage, mise en avant seule en tête de /offres et en colonne
 * principale sur l'accueil. Elle n'est pas répétée dans la grille du catalogue.
 */
export const STARTER_OFFER = {
  id: "contact-pack-lancement",
  serviceHref: "/services/marketing-b2b-externalise",
  name: "Pack Lancement",
  price: "899 €",
  billing: "HT/mois · 3 mois maximum",
  description:
    "L'offre test tout inclus pour les startups et petites PME : fichier, emailing, appels et suivi, sur 3 mois maximum.",
  features: [
    "Fichier de contacts ciblés",
    "Campagne emailing",
    "Appels et prise de rendez-vous",
    "Suivi et reporting",
  ],
  highlight: true,
  tag: "Startups & PME",
};

/*
 * Catalogue resserré (décembre 2026) : 9 offres au lieu de 19, pour que le
 * visiteur compare peu d'options et voie d'abord le Pack Lancement.
 * Retirées de la grille : Fichier Pro, Fichier sur mesure, les 3 packs SMS,
 * Stratégie Email, Landing Page ; E-commerce, Chatbot IA, Migration CRM et
 * Identité Visuelle sont regroupés dans « Projet digital sur mesure ».
 */
export const OFFER_CATEGORIES = [
  {
    id: "contact",
    label: "Prospection & RDV",
    headline: "Prospection, fichiers et RDV dans un seul cockpit.",
    summary:
      "Des offres commerciales modulaires pour lancer, nourrir et transformer vos campagnes B2B.",
    sections: [
      {
        id: "rdv",
        title: "Acquisition & RDV",
        eyebrow: "Pipeline commercial",
        description:
          "Quand la prospection a fait ses preuves : une équipe dédiée, des rendez-vous qualifiés ou une cellule de qualification.",
        offers: [
          {
            id: "contact-growth-standard",
            serviceHref: "/services/prospection-commerciale-externalisee",
            name: "Growth Standard",
            price: "1 590 €",
            billing: "HT/mois + 150 € HT par RDV validé et honoré",
            description:
              "Pour nous confier toute votre prospection : une équipe dédiée sur quatre canaux. Les 150 € HT ne sont dus que pour un rendez-vous qui a eu lieu.",
            features: [
              "Prospection multicanale",
              "Reporting hebdomadaire",
              "Intégration CRM",
              "Briefing avant-vente",
            ],
          },
          {
            id: "contact-vente-rdv",
            serviceHref: "/services/prise-rendez-vous-b2b",
            name: "Vente au Rendez-Vous",
            price: "599 €",
            billing: "HT de mise en place + 55 € HT par RDV",
            description:
              "Pour un besoin centré sur le téléphone, sans abonnement mensuel : une mise en place, puis un prix par rendez-vous. 10 RDV minimum.",
            features: [
              "10 RDV minimum",
              "Formation des téléconseillers",
              "Relances email et SMS sous 48h",
              "Plateforme de suivi en temps réel",
            ],
          },
          {
            id: "contact-qualification-leads",
            serviceHref: "/services/qualification-leads-b2b",
            name: "Qualification de Leads",
            price: "7 €",
            billing: "HT/lead qualifié",
            description:
              "Pour les leads que vous avez déjà (formulaires, salons, inbound) : une cellule d'appel les rappelle et les qualifie.",
            features: [
              "Minimum 100 leads",
              "Jusqu'à 5 appels par lead sur 10 jours",
              "Relances stratégiques",
              "Fiche de qualification détaillée",
            ],
          },
        ],
      },
      {
        id: "data",
        title: "Fichiers & campagnes",
        eyebrow: "Data et activation",
        description:
          "Un fichier prêt à prospecter, ou une campagne email et SMS complète pour l'activer.",
        offers: [
          {
            id: "file-starter-500",
            serviceHref: "/services/fichier-prospection-b2b",
            name: "Fichier Starter",
            price: "290 €",
            billing: "HT · 500 contacts",
            description:
              "Un fichier prêt à prospecter pour tester une cible rapidement.",
            features: [
              "500 contacts ciblés",
              "Emails vérifiés",
              "Données entreprise essentielles",
              "Livraison rapide",
            ],
          },
          {
            id: "full-campaign-pack",
            serviceHref: "/services/campagnes-email-sms-b2b",
            name: "Pack Full Campagne",
            price: "890 €",
            billing: "HT/mois",
            description:
              "Emailing massif et relance SMS ciblée sur les contacts ayant ouvert ou cliqué.",
            features: [
              "5 000 emails inclus",
              "1 000 SMS de relance",
              "Ciblage des ouvreurs et cliqueurs",
              "Reporting de performance",
            ],
            tag: "Full funnel",
          },
        ],
      },
    ],
  },
  {
    id: "digital",
    label: "Solutions Digitales",
    headline: "Sites, automatisations et identité pour convertir mieux.",
    summary:
      "Une grille digitale courte, avec options d'abonnement pour maintenance, évolution et optimisation.",
    sections: [
      {
        id: "digital-grid",
        title: "Sites et projets digitaux",
        eyebrow: "Production digitale",
        description:
          "Chaque offre peut être livrée en projet ponctuel, avec un abonnement optionnel pour maintenir et améliorer.",
        offers: [
          {
            id: "digital-site-vitrine",
            name: "Site Vitrine",
            price: "1 200 €",
            billing: "HT · projet",
            subscription: "Abonnement optionnel dès 89 €/mois",
            description:
              "Site 5 pages, responsive, rapide et prêt pour la conversion locale ou B2B.",
            features: [
              "Design personnalisé",
              "SEO de base",
              "Formulaire de contact",
              "Livraison 15 jours",
            ],
          },
          {
            id: "digital-site-avance",
            name: "Site Avancé",
            price: "3 500 €",
            billing: "HT · projet",
            subscription: "Abonnement optionnel dès 190 €/mois",
            description:
              "Site complet pour contenus, formulaires avancés, tracking et parcours de conversion.",
            features: [
              "Architecture sur mesure",
              "Pages de service avancées",
              "Tracking et analytics",
              "Formation à la prise en main",
            ],
            highlight: true,
            tag: "Conversion",
          },
          {
            id: "digital-sur-mesure",
            name: "Projet digital sur mesure",
            price: "Sur devis",
            billing: "projet",
            description:
              "E-commerce, chatbot IA, migration CRM ou identité visuelle : un devis selon votre besoin.",
            features: [
              "Boutique e-commerce",
              "Chatbot IA entraîné sur vos contenus",
              "Migration et automatisation CRM",
              "Logo et identité visuelle",
            ],
          },
        ],
      },
    ],
  },
];

export const getOfferCount = (categoryId) => {
  const category = OFFER_CATEGORIES.find((item) => item.id === categoryId);
  return category
    ? category.sections.reduce((total, section) => total + section.offers.length, 0)
    : 0;
};

/** Flat view of every offer, used to look one up by id. */
export const ALL_OFFERS = [
  STARTER_OFFER,
  ...OFFER_CATEGORIES.flatMap((category) =>
    category.sections.flatMap((section) => section.offers),
  ),
];

/** Offre lue par son id, ou null (les ids envoyés par un formulaire ne sont pas fiables). */
export const getOfferById = (id) => ALL_OFFERS.find((offer) => offer.id === id) || null;

/**
 * Returns the offers matching the given ids, in the order requested.
 * Lets other surfaces (e.g. the homepage teaser) reuse catalogue pricing
 * without duplicating it.
 */
export const getOffersByIds = (ids) =>
  ids
    .map((id) => ALL_OFFERS.find((offer) => offer.id === id))
    .filter(Boolean);
