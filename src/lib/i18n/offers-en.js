/**
 * Catalogue d'offres en anglais, pour les pages /en.
 *
 * Le catalogue français (offers-catalog.js, offers-pricing-meta.js, offer-terms.js)
 * reste la source des montants, des ids et des liens : ce module ne remplace que
 * les textes. Les montants affichés sont reformatés à l'anglaise (« 1 590 € » →
 * « €1,590 ») à partir des mêmes nombres ; « HT » devient « excl. VAT ».
 * Formulaires, emails de devis et assistant restent sur le catalogue français.
 */
import { ALL_OFFERS, OFFER_CATEGORIES, STARTER_OFFER, getOffersByIds } from "../offers-catalog.js";
import { OFFER_PRICING, getPricing } from "../offers-pricing-meta.js";
import { localizedPath } from "./routes.js";

// Textes anglais par id d'offre. Noms propres d'offre gardés : Pack Lancement, Growth Standard.
const OFFERS_EN = {
  "contact-pack-lancement": {
    price: "€899",
    billing: "excl. VAT/month · 3 months maximum",
    description:
      "The all-inclusive trial offer for startups and small businesses: database, emailing, calls and follow-up, for 3 months maximum.",
    features: ["Targeted contact database", "Email campaign", "Calls and appointment setting", "Follow-up and reporting"],
    tag: "Startups & SMEs",
  },
  "contact-growth-standard": {
    price: "€1,590",
    billing: "excl. VAT/month + €150 excl. VAT per validated meeting that takes place",
    description:
      "To hand us all of your prospecting: a dedicated team on four channels. The €150 excl. VAT is only due for a meeting that actually took place.",
    features: ["Multichannel prospecting", "Weekly reporting", "CRM integration", "Pre-sales briefing"],
  },
  "contact-vente-rdv": {
    name: "Pay-per-Meeting",
    price: "€599",
    billing: "excl. VAT setup + €55 excl. VAT per meeting",
    description:
      "For a phone-focused need, with no monthly subscription: a one-off setup, then a price per meeting. 10 meetings minimum.",
    features: [
      "10 meetings minimum",
      "Telemarketer training",
      "Email and SMS follow-ups within 48 hours",
      "Real-time tracking platform",
    ],
  },
  "contact-qualification-leads": {
    name: "Lead Qualification",
    price: "€7",
    billing: "excl. VAT/qualified lead",
    description:
      "For the leads you already have (forms, trade shows, inbound): a call team calls them back and qualifies them.",
    features: [
      "Minimum 100 leads",
      "Up to 5 calls per lead over 10 days",
      "Strategic follow-ups",
      "Detailed qualification sheet",
    ],
  },
  "file-starter-500": {
    name: "Starter Database",
    price: "€290",
    billing: "excl. VAT · 500 contacts",
    description: "A prospect database ready to use, to test a target quickly.",
    features: ["500 targeted contacts", "Verified emails", "Essential company data", "Fast delivery"],
  },
  "full-campaign-pack": {
    name: "Full Campaign Pack",
    price: "€890",
    billing: "excl. VAT/month",
    description: "Mass emailing and targeted SMS follow-up to the contacts who opened or clicked.",
    features: ["5,000 emails included", "1,000 follow-up SMS", "Targeting of openers and clickers", "Performance reporting"],
    tag: "Full funnel",
  },
  "digital-site-vitrine": {
    name: "Showcase Website",
    price: "€1,200",
    billing: "excl. VAT · project",
    subscription: "Optional subscription from €89/month",
    description: "A 5-page website, responsive, fast and ready for local or B2B conversion.",
    features: ["Custom design", "Basic SEO", "Contact form", "Delivered in 15 days"],
  },
  "digital-site-avance": {
    name: "Advanced Website",
    price: "€3,500",
    billing: "excl. VAT · project",
    subscription: "Optional subscription from €190/month",
    description: "A complete website for content, advanced forms, tracking and conversion journeys.",
    features: ["Custom architecture", "Advanced service pages", "Tracking and analytics", "Onboarding training"],
    tag: "Conversion",
  },
  "digital-sur-mesure": {
    name: "Custom Digital Project",
    price: "On quote",
    billing: "project",
    description: "E-commerce, AI chatbot, CRM migration or visual identity: a quote based on your needs.",
    features: ["E-commerce store", "AI chatbot trained on your content", "CRM migration and automation", "Logo and visual identity"],
  },
};

const CATEGORIES_EN = {
  contact: {
    label: "Prospecting & meetings",
    headline: "Prospecting, databases and meetings in a single cockpit.",
    summary: "Modular sales offers to launch, feed and convert your B2B campaigns.",
  },
  digital: {
    label: "Digital Solutions",
    headline: "Websites, automations and identity to convert better.",
    summary: "A short digital range, with subscription options for maintenance, upgrades and optimisation.",
  },
};

const SECTIONS_EN = {
  rdv: {
    title: "Acquisition & meetings",
    eyebrow: "Sales pipeline",
    description:
      "Once prospecting has proven itself: a dedicated team, qualified meetings or a qualification unit.",
  },
  data: {
    title: "Databases & campaigns",
    eyebrow: "Data and activation",
    description: "A prospect database ready to use, or a complete email and SMS campaign to activate it.",
  },
  "digital-grid": {
    title: "Websites and digital projects",
    eyebrow: "Digital production",
    description:
      "Each offer can be delivered as a one-off project, with an optional subscription to maintain and improve it.",
  },
};

/** Une offre dans la langue demandée (lien de service compris). */
export function localizeOffer(offer, locale) {
  if (!offer) return offer;
  const serviceHref = offer.serviceHref && localizedPath(offer.serviceHref, locale);
  if (locale !== "en") return offer;
  return { ...offer, ...OFFERS_EN[offer.id], ...(serviceHref ? { serviceHref } : {}) };
}

export const getStarterOffer = (locale) => localizeOffer(STARTER_OFFER, locale);

export const getOffersByIdsLocalized = (ids, locale) =>
  getOffersByIds(ids).map((offer) => localizeOffer(offer, locale));

export function getOfferCategories(locale) {
  if (locale !== "en") return OFFER_CATEGORIES;
  return OFFER_CATEGORIES.map((category) => ({
    ...category,
    ...CATEGORIES_EN[category.id],
    sections: category.sections.map((section) => ({
      ...section,
      ...SECTIONS_EN[section.id],
      offers: section.offers.map((offer) => localizeOffer(offer, "en")),
    })),
  }));
}

export const CADENCE_LABEL_BY_LOCALE = {
  fr: { "one-shot": "Paiement unique", monthly: "Abonnement", usage: "À l'usage", quote: "Sur devis" },
  en: { "one-shot": "One-off payment", monthly: "Subscription", usage: "Pay per use", quote: "On quote" },
};

/** Montant en euros : « 1 590 € » en français, « €1,590 » en anglais. */
export function formatEurosLocalized(value, locale) {
  if (locale !== "en") return `${new Intl.NumberFormat("fr-FR").format(value)} €`;
  return `€${new Intl.NumberFormat("en-US").format(value)}`;
}

// Libellés d'unité de offers-pricing-meta.js, en anglais.
const UNIT_LABELS_EN = {
  "par RDV validé et honoré": "per validated meeting that takes place",
  "par RDV": "per meeting",
  "par lead qualifié": "per qualified lead",
  "à l'unité": "per unit",
};
export const unitLabel = (label, locale) => (locale === "en" ? UNIT_LABELS_EN[label] ?? label : label);

/** Les deux offres à prix par rendez-vous (voir offer-terms.js), en anglais. */
export function getOfferTermsEn() {
  const growth = OFFER_PRICING["contact-growth-standard"];
  const vente = OFFER_PRICING["contact-vente-rdv"];
  const money = (n) => formatEurosLocalized(n, "en");
  return {
    GROWTH_STANDARD: {
      id: "contact-growth-standard",
      name: "Growth Standard",
      href: localizedPath(ALL_OFFERS.find((o) => o.id === "contact-growth-standard").serviceHref, "en"),
      monthly: money(growth.amount),
      perRdv: money(growth.usage.amount),
      perRdvLabel: UNIT_LABELS_EN[growth.usage.label],
      line: `${money(growth.amount)} excl. VAT per month + ${money(growth.usage.amount)} excl. VAT ${UNIT_LABELS_EN[growth.usage.label]}`,
    },
    VENTE_AU_RDV: {
      id: "contact-vente-rdv",
      name: OFFERS_EN["contact-vente-rdv"].name,
      href: localizedPath(ALL_OFFERS.find((o) => o.id === "contact-vente-rdv").serviceHref, "en"),
      setup: money(vente.amount),
      perRdv: money(vente.usage.amount),
      line: `${money(vente.amount)} excl. VAT setup + ${money(vente.usage.amount)} excl. VAT per meeting`,
    },
  };
}

export { getPricing };
