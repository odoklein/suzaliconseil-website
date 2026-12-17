import Link from "next/link";
import { FaqList } from "../kit";
import { TRANSACTIONAL_SERVICES } from "../../lib/transactional-services";
import { GROWTH_STANDARD, VENTE_AU_RDV } from "../../lib/offer-terms";
import { getOfferTermsEn } from "@/lib/i18n/offers-en";
import { localizedPath } from "@/lib/i18n/routes";
import { pick } from "@/lib/i18n/pick";
// Les montants ne figurent volontairement pas dans cette réponse : une FAQ qui cite les prix
// par rendez-vous des deux offres côte à côte les mélange. Chaque prix reste sur la carte de
// son offre, dans le catalogue.

/*
 * Four questions are reused verbatim from the service pages so the pricing
 * page never answers something differently from the page it links to.
 *
 * Two are derived strictly from catalogue data (minimum volumes, billing
 * units) — they restate figures already published on the offers themselves
 * rather than introducing new commercial terms.
 */
const FROM_SERVICES = [
  { service: "externalisee", index: 0, label: "Prospection externalisée" },
  { service: "qualification", index: 1, label: "Qualification de leads B2B" },
  { service: "fichier", index: 1, label: "Fichier de prospection B2B" },
  { service: "externalisee", index: 2, label: "Prospection externalisée" },
];

const DERIVED = [
  {
    question: "Y a-t-il un volume minimum par offre ?",
    answer:
      "Oui, selon l'offre : la Vente au Rendez-Vous porte sur 10 RDV minimum, et la Qualification de Leads sur 100 leads minimum. Le Fichier Starter compte 500 contacts. Le Pack Lancement, lui, dure 3 mois au maximum.",
    href: "/offres",
    label: "Voir le catalogue",
  },
  {
    question: "Comment sont facturées les différentes offres ?",
    answer:
      `Quatre modes coexistent : un paiement unique (fichier, sites web), un abonnement mensuel (Pack Lancement, limité à 3 mois ; ${GROWTH_STANDARD.name}, avec une part variable par rendez-vous ; Pack Full Campagne), une facturation à l'usage (Qualification de Leads, ${VENTE_AU_RDV.name}) et le sur-devis pour les projets sur mesure. Le prix exact de chaque offre est affiché, avec son nom, dans le catalogue.`,
    href: "/offres",
    label: "Voir le catalogue",
  },
];

const ENTRIES = [
  ...FROM_SERVICES.map(({ service, index, label }) => {
    const source = TRANSACTIONAL_SERVICES[service];
    const [question, answer] = source.faqs[index];
    return { question, answer, href: source.path, label };
  }),
  ...DERIVED,
];

/*
 * English: the same six questions, translated from the French sources above
 * (same order, same figures). Hrefs stay French paths; localizedPath() maps them.
 */
const TERMS_EN = getOfferTermsEn();
const ENTRIES_EN = [
  {
    question: "How does the engagement start?",
    answer:
      "With an onboarding workshop that sets your target, your value proposition, the qualification criteria and the handoff to your sales reps. Campaigns go live within 7 days once the targeting and messages have been validated with you.",
    href: TRANSACTIONAL_SERVICES.externalisee.path,
    label: "Outsourced prospecting",
  },
  {
    question: "How many attempts do you make?",
    answer:
      "The catalog provides for up to five calls per lead over ten days for the qualification offer concerned.",
    href: TRANSACTIONAL_SERVICES.qualification.path,
    label: "B2B lead qualification",
  },
  {
    question: "Is the database compatible with our CRM?",
    answer:
      "Yes. Delivery in CSV or Excel follows a format defined with you, to make import and mapping easier.",
    href: TRANSACTIONAL_SERVICES.fichier.path,
    label: "B2B prospect database",
  },
  {
    question: "How do you track results?",
    answer:
      "You receive a weekly report on the contacts handled, conversations, qualifications, objections encountered and meetings booked. It is reviewed with you every week and the setup is adjusted accordingly.",
    href: TRANSACTIONAL_SERVICES.externalisee.path,
    label: "Outsourced prospecting",
  },
  {
    question: "Is there a minimum volume per offer?",
    answer:
      "Yes, depending on the offer: Pay-per-Meeting covers a minimum of 10 meetings, and Lead Qualification a minimum of 100 leads. The Starter Database contains 500 contacts. The Pack Lancement lasts 3 months at most.",
    href: "/offres",
    label: "See the catalog",
  },
  {
    question: "How are the different offers billed?",
    answer:
      `Four models coexist: a one-off payment (database, websites), a monthly subscription (Pack Lancement, limited to 3 months; ${TERMS_EN.GROWTH_STANDARD.name}, with a variable part per meeting; Full Campaign Pack), pay-per-use billing (Lead Qualification, ${TERMS_EN.VENTE_AU_RDV.name}) and quotes for custom projects. The exact price of each offer is shown, with its name, in the catalog.`,
    href: "/offres",
    label: "See the catalog",
  },
];

const COPY = {
  fr: {
    entries: ENTRIES,
    title: "Avant de choisir une offre.",
    intro: "Volumes, facturation, données et démarrage : ce qu'il faut savoir avant d'engager un budget.",
  },
  en: {
    entries: ENTRIES_EN,
    title: "Before choosing an offer.",
    intro: "Volumes, billing, data and getting started: what you need to know before committing a budget.",
  },
};

/* The answer keeps its link to the page it was taken from; the FAQPage
   JSON-LD (emitted by FaqList) carries the plain answer text. */
const toItems = (entries, locale) => entries.map(({ question, answer, href, label }) => ({
  question,
  answerText: answer,
  answer: (
    <>
      <p>{answer}</p>
      <Link
        href={localizedPath(href === "/offres" ? "/offres#catalogue" : href, locale)}
        className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold tracking-[-0.01em] text-[#0D332B] underline decoration-[#0D332B]/25 decoration-[2px] underline-offset-[6px] transition-colors hover:decoration-[#0D332B]"
      >
        {label}
        <span aria-hidden="true">→</span>
      </Link>
    </>
  ),
}));

const PricingFaq = ({ locale = "fr" }) => {
  const t = pick(COPY, locale);
  return <FaqList title={t.title} intro={t.intro} items={toItems(t.entries, locale)} locale={locale} />;
};

export default PricingFaq;
