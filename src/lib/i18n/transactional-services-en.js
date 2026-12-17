import { getOffersByIdsLocalized, getOfferTermsEn } from "./offers-en.js";
import { localizedPath } from "./routes.js";
import { SITE_URL } from "../seo.js";
import { GROWTH_STANDARD, VENTE_AU_RDV } from "../offer-terms.js";

/*
 * English version of lib/transactional-services.js, for the /en service pages.
 * Same keys and same shape as TRANSACTIONAL_SERVICES; paths are the English
 * paths of the route map. Prices are read from the English offer catalogue
 * (offers-en.js), never retyped, so they cannot drift from /en/pricing.
 */
export const [GROWTH_STANDARD_OFFER_EN, VENTE_RDV_OFFER_EN, FILE_STARTER_OFFER_EN] = getOffersByIdsLocalized(
  ["contact-growth-standard", "contact-vente-rdv", "file-starter-500"],
  "en",
);

/** "excl. VAT/month + €150 …" → "excl. VAT per month + €150 …", to read as a sentence. */
export const billingInSentenceEn = (offer) =>
  offer.billing.replace(/^(excl\. VAT)?\//, (_, vat) => (vat ? "excl. VAT per " : "per "));

const en = (frPath) => localizedPath(frPath, "en");

/*
 * JSON-LD Offer of the two per-meeting offers, in English (see lib/offer-schemas.js
 * for the French version and its rule: only on a page that shows these exact prices).
 */
const spec = (price, extra) => ({
  "@type": "UnitPriceSpecification",
  price: String(price),
  priceCurrency: "EUR",
  valueAddedTaxIncluded: false,
  ...extra,
});

export function growthStandardOfferEn() {
  const terms = getOfferTermsEn().GROWTH_STANDARD;
  return {
    "@type": "Offer",
    name: terms.name,
    url: `${SITE_URL}${en("/offres")}`,
    priceCurrency: "EUR",
    price: String(GROWTH_STANDARD.amounts.monthly),
    description: `${terms.name} offer: ${terms.line}.`,
    priceSpecification: [
      spec(GROWTH_STANDARD.amounts.monthly, { name: "Monthly subscription", billingDuration: "P1M" }),
      spec(GROWTH_STANDARD.amounts.perRdv, { name: "Variable part", unitText: terms.perRdvLabel }),
    ],
  };
}

export function venteAuRdvOfferEn() {
  const terms = getOfferTermsEn().VENTE_AU_RDV;
  return {
    "@type": "Offer",
    name: terms.name,
    url: `${SITE_URL}${en("/offres")}`,
    priceCurrency: "EUR",
    price: String(VENTE_AU_RDV.amounts.setup),
    description: `${terms.name} offer: ${terms.line}.`,
    priceSpecification: [
      spec(VENTE_AU_RDV.amounts.setup, { name: "Setup (one-off payment)" }),
      spec(VENTE_AU_RDV.amounts.perRdv, { name: "Per meeting", unitText: "per meeting" }),
    ],
  };
}

export const TRANSACTIONAL_SERVICES_EN = {
  externalisee: {
    path: en("/services/prospection-commerciale-externalisee"),
    title: "Outsourced sales prospecting | Suzali Conseil",
    description: `Outsource your B2B prospecting: a dedicated team, calls, emails and LinkedIn, qualified meetings in your calendar. From ${GROWTH_STANDARD_OFFER_EN.price}/month. Free audit.`,
    eyebrow: "Outsourced sales force",
    h1: "Outsourced sales prospecting",
    introduction:
      "We handle your B2B prospecting end to end: targeting decision-makers, calls, emails and LinkedIn messages, qualification, then meetings handed over to your sales reps with a written summary. A dedicated team starts within a few days, with no hiring on your side.",
    suitableFor: [
      "SMEs that want to build a pipeline without hiring right away",
      "Sales teams that lack the time to prospect",
      "Companies launching a new offer or entering a new market",
      "Business owners who want to test a market before assigning sales reps to it",
    ],
    deliverables: [
      "ICP targeting and a verified contact database",
      "Scripts and sequences approved with you before anything is sent",
      "Prospecting by phone, email and LinkedIn",
      "Meetings booked in your calendar, with a pre-sales briefing",
      "Integration with your CRM and a full history of every exchange",
      "Weekly reporting",
    ],
    process: [
      ["Scoping", "Onboarding workshop: your ideal customer based on your closed deals, value proposition, qualification criteria and handoff."],
      ["Preparation", "Targeted and verified database, call scripts, email and LinkedIn sequences, connection to your CRM. Campaigns live within 7 days of approval."],
      ["Activation", "Calls, emails, messages and follow-ups by our team. Each meeting is qualified against your criteria, then booked in your calendar with its written summary."],
      ["Management", "Weekly review: contacts handled, conversations, objections, meetings. Messages and segments that don't convert are rewritten or dropped."],
    ],
    // Same order as the French version: the first three questions may be reused
    // by the home page FAQ (index 0 and 1) and the pricing page FAQ (index 0 and 2).
    faqs: [
      ["How does the engagement start?", "With an onboarding workshop that sets your target, your value proposition, the qualification criteria and the handoff to your sales reps. Campaigns are live within 7 days once the targeting and messages have been approved with you."],
      ["Which channels are used?", "The setup combines phone, email and LinkedIn depending on your audience, your data and the applicable rules. The phone remains the most reliable channel to qualify a need; email and LinkedIn open the door and prepare the call."],
      ["How do you track results?", "You receive a weekly report on contacts handled, conversations, qualifications, objections encountered and meetings booked. It is reviewed with you every week and the setup is adjusted accordingly."],
      ["How much does outsourced sales prospecting cost?", `At Suzali Conseil, the Growth Standard offer costs ${GROWTH_STANDARD_OFFER_EN.price} ${billingInSentenceEn(GROWTH_STANDARD_OFFER_EN)}. The flat fee covers the team, targeting, tools and management; the variable part applies to validated meetings. For a need limited to phone appointment setting, the ${VENTE_RDV_OFFER_EN.name} offer starts at ${VENTE_RDV_OFFER_EN.price} ${VENTE_RDV_OFFER_EN.billing}.`],
      ["Outsourcing or hiring an in-house sales rep: which should you choose?", "Hiring means a fully loaded salary, tools, data and several months of recruiting and then training before reaching a normal pace, whether or not results follow. Outsourcing starts within a few days with a method and tools already in place. In-house remains preferable when the sale requires highly specialized product expertise from the very first call; many companies outsource to launch a market, then hire once the pitch has been validated."],
      ["How quickly does the engagement start?", "Campaigns are live within 7 days of approval of the targeting and messages. The pace of the conversations that follow then depends on the length of the sales cycle in your market."],
      ["Do I keep control over the pitch and the prospects?", "Yes. Scripts and sequences are approved with you before anything is sent, every exchange is logged in the CRM and every meeting comes with a written summary. Your sales reps lead the sale; our team opens the door and qualifies."],
      ["Is outsourced prospecting GDPR-compliant?", "Yes, if it follows the rules of B2B prospecting. You may contact a professional about their business, provided you inform them of where their data comes from and respect their right to object; by email, the message must relate to their role and offer a simple way to unsubscribe. Our databases are sourced and objection requests are applied immediately."],
      ["How does it differ from outbound marketing or appointment setting?", "Outsourced prospecting describes the way of working together: an external team handles the whole process. Outbound marketing refers to digital channels (cold email, LinkedIn, ABM), and appointment setting focuses on filling the calendar, mainly by phone. Outsourced prospecting combines both."],
    ],
    related: [
      [en("/services/commercial"), "Sales prospecting solutions"],
      [en("/services/teleprospection-b2b"), "B2B telemarketing"],
      [en("/services/outbound-marketing-b2b"), "B2B outbound marketing"],
      [en("/services/prise-rendez-vous-b2b"), "B2B appointment setting"],
    ],
  },
  marketing: {
    path: en("/services/marketing-b2b-externalise"),
    title: "Outsourced B2B marketing: a dedicated team | Suzali Conseil",
    description:
      "Outsource your B2B marketing: strategy, outbound prospecting, content, SEO and automation run by a dedicated team, with weekly reporting.",
    eyebrow: "Outsourced B2B marketing",
    h1: "Outsourced B2B marketing",
    parent: { label: "Services", href: en("/services") },
    introduction:
      "We take on all or part of your B2B marketing: positioning, outbound prospecting, content, SEO and automation. A dedicated team and weekly management, without hiring a marketing department.",
    suitableFor: [
      "SMEs and mid-sized companies with no structured marketing team, or with a team of one or two people",
      "Business owners who want marketing tied to meetings and sales, not just to visibility",
      "Companies launching an offer or entering a new market",
      "In-house marketing teams that need extra support on outbound, SEO or automation",
    ],
    deliverables: [
      "Positioning, priority targets and messaging written with you",
      "Action plan by channel: outbound, content, SEO, email",
      "Production and publication of content approved before it goes live",
      "Email, LinkedIn and phone prospecting campaigns",
      "Automations and tracking in your CRM",
      "Weekly reporting",
    ],
    process: [
      ["Assessment", "Review of your offer, your current customers, your website and your channels. We identify what already works and what is missing."],
      ["Action plan", "Priorities by channel, timeline and KPIs, presented with the reasons behind each choice. Nothing is launched without your approval."],
      ["Production", "Messages, content, campaigns and automations are produced by our team, then reviewed by you before release."],
      ["Management", "Weekly review of the agreed KPIs. What produces nothing is corrected or stopped; what works is reinforced."],
    ],
    faqs: [
      ["What does outsourced B2B marketing cover?", "It means an external team takes charge of all or part of the actions that bring in qualified prospects: positioning, outbound prospecting, content, SEO, emailing and automation. You choose the scope, from a single targeted action to a complete setup."],
      ["How does it differ from outsourced sales prospecting?", "Outsourced prospecting focuses on making contact and booking meetings. Outsourced B2B marketing is broader: it also works on the positioning, content and SEO that make prospecting more effective and build inbound demand."],
      ["Do we keep control over messages and content?", "Yes. Every message, piece of content or campaign is presented to you before release, and you follow what has been done every week."],
      ["How do we get started?", "With a free audit of your situation. It leads to a prioritized action plan, whether or not you then work with us. Published prices are on the Pricing page."],
    ],
    related: [
      [en("/services/outbound-marketing-b2b"), "B2B outbound marketing"],
      [en("/services/digital/seo-acquisition"), "B2B SEO and digital acquisition"],
      [en("/services/digital/strategie-digitale"), "B2B digital marketing strategy"],
      [en("/services/prospection-commerciale-externalisee"), "Outsourced sales prospecting"],
    ],
  },
  paris: {
    path: en("/services/agence-generation-de-leads-paris"),
    title: "B2B lead generation agency in Paris | Suzali Conseil",
    description:
      "B2B lead generation agency based in Paris: targeting decision-makers in the Paris region, multichannel prospecting, qualification and meetings in your calendar.",
    eyebrow: "Paris-based agency",
    h1: "B2B lead generation agency in Paris",
    parent: { label: "B2B lead generation", href: en("/services/generation-leads-b2b") },
    footnote:
      "Suzali Conseil is based in Paris (2nd arrondissement). Campaigns are run remotely, and management meetings are held by video call or in person, as you prefer.",
    introduction:
      "Do you sell to companies in Paris and the Île-de-France region, or are you based in Paris and want a team close by to generate your leads? We target decision-makers, contact them by email, LinkedIn and phone, qualify their need and book meetings in your sales reps' calendars.",
    suitableFor: [
      "Paris-based companies that want a point of contact in their city",
      "Businesses targeting companies in Paris and Île-de-France without a dedicated sales team",
      "Software publishers, firms and service providers whose target is concentrated in the Paris region",
      "Business owners who want to test the Paris region before assigning sales reps to it",
    ],
    deliverables: [
      "Company targeting by area, sector, size and decision-maker role",
      "Verified database of business contacts",
      "Email, LinkedIn and call sequences written for each segment",
      "Qualification of each lead against your criteria",
      "Meetings booked in your calendar, with a pre-sales briefing",
      "Weekly reporting and CRM tracking",
    ],
    process: [
      ["Scoping", "Your ideal customer, your best deals, the area to cover and what a qualified lead means for you."],
      ["Targeting", "Companies and decision-makers in Paris and Île-de-France that meet your criteria, verified before anything is sent."],
      ["Activation", "Email, LinkedIn and call sequences on the approved target, follow-ups, then qualification of the replies."],
      ["Handoff", "Each qualified lead arrives with its notes; meetings are booked in your sales reps' calendars."],
    ],
    faqs: [
      ["Are you based in Paris?", "Yes. Suzali Conseil is based in Paris, in the 2nd arrondissement. We also work remotely with companies across the rest of France."],
      ["Do you only target Paris-based companies?", "No. The area can be set freely: central Paris, Île-de-France, several regions or the whole country. This page is for those whose target or head office is in Paris."],
      ["How does this differ from your general lead generation page?", "The general page describes our whole B2B lead generation method. This one is for those looking for an agency in Paris and explains what that changes: the target area, the business districts and proximity for management meetings."],
      ["How do I get a quote?", "Contact us for a free audit of your current prospecting. The prices of each service are published on the Pricing page."],
    ],
    related: [
      [en("/services/generation-leads-b2b"), "B2B lead generation"],
      [en("/services/prise-rendez-vous-b2b"), "B2B appointment setting"],
      [en("/services/teleprospection-b2b"), "B2B telemarketing"],
      [en("/services/fichier-prospection-b2b"), "B2B prospect database"],
    ],
  },
  fichier: {
    path: en("/services/fichier-prospection-b2b"),
    title: "Qualified B2B prospect database | Suzali Conseil",
    description: `B2B prospect database targeted to your ICP, verified and deduplicated, delivered in CSV or Excel for your CRM. From ${FILE_STARTER_OFFER_EN.price} ${FILE_STARTER_OFFER_EN.billing}. Order yours.`,
    eyebrow: "Usable B2B data",
    h1: "Qualified B2B prospect database",
    introduction:
      "We build a prospect database aligned with your market and your sales criteria, with structured, verified data your teams can use right away.",
    suitableFor: [
      "Teams preparing a targeted prospecting campaign",
      "Companies that need to enrich or clean up their B2B database",
      "Sales reps who want to focus their efforts on the right ICP",
    ],
    deliverables: [
      "ICP criteria: sector, size, area, role and useful signals",
      "Business contact details, depending on availability",
      "Company data and segmentation by priority",
      "Quality checks and deduplication",
      "CSV or Excel delivery, ready for your CRM",
    ],
    process: [
      ["Targeting", "Validation of your market, the target roles and the exclusions."],
      ["Collection", "Building and enriching the database according to the agreed fields."],
      ["Checks", "Verification, normalization and removal of duplicates."],
      ["Delivery", "Handover of the database and activation recommendations suited to your use."],
    ],
    faqs: [
      ["Which fields are delivered?", "The structure depends on the targeting and can include company, sector, size, role, name and available business contact details."],
      ["Is the database compatible with our CRM?", "Yes. The CSV or Excel delivery follows a format defined with you to make import and mapping easier."],
      ["How do you take GDPR into account?", "Scoping covers a relevant B2B use, data minimization and good practice for informing contacts and handling objections."],
    ],
    related: [
      [en("/services/generation-leads-b2b"), "B2B lead generation"],
      [en("/services/campagnes-email-sms-b2b"), "B2B email and SMS campaigns"],
      [en("/services/qualification-leads-b2b"), "B2B lead qualification"],
      [en("/offres"), "B2B database pricing"],
    ],
  },
  qualification: {
    path: en("/services/qualification-leads-b2b"),
    title: "B2B sales lead qualification | Suzali Conseil",
    description:
      "Turn your inbound or existing contacts into qualified leads through phone calls, sales scoring and a clear handoff to your sales team in your CRM.",
    eyebrow: "Scoring and handoff",
    h1: "B2B lead qualification",
    introduction:
      "Our team contacts, follows up and assesses your leads against sales criteria defined together, so your salespeople can focus on actionable opportunities.",
    suitableFor: [
      "Marketing teams generating leads that need to be handled quickly",
      "Sales reps with a database that is still poorly qualified",
      "Companies that want a more reliable marketing-to-sales handoff",
    ],
    deliverables: [
      "Qualification grid and sales scoring",
      "Up to five call attempts depending on the offer chosen",
      "Collection of needs, context, timeline and level of interest",
      "Detailed status and conversation notes",
      "CRM handoff and prioritized follow-ups",
    ],
    process: [
      ["Criteria", "Defining the information a sales rep needs to take over."],
      ["Contact", "Calls and follow-ups at the pace planned for each lead."],
      ["Qualification", "Structured assessment, notes and priority level."],
      ["Handoff", "CRM update and handoff to the relevant sales reps."],
    ],
    faqs: [
      ["Which leads can you qualify?", "We can handle inbound leads, event registrants, a CRM database or contacts from a campaign."],
      ["How many attempts do you make?", "The catalogue provides for up to five calls per lead over ten days for the qualification offer concerned."],
      ["What does the sales team receive?", "Each lead comes with a status, useful answers, notes and a recommended next action."],
    ],
    related: [
      [en("/services/prise-rendez-vous-b2b"), "B2B appointment setting"],
      [en("/services/teleprospection-b2b"), "B2B telemarketing"],
      [en("/services/fichier-prospection-b2b"), "B2B prospect database"],
      [en("/offres"), "Qualification pricing"],
    ],
  },
  campagnes: {
    path: en("/services/campagnes-email-sms-b2b"),
    title: "B2B email and SMS campaigns | Suzali Conseil",
    description:
      "B2B email and SMS campaigns: segmentation, sequences written for each target, follow-ups and reporting on useful replies. Activate your prospect database.",
    eyebrow: "Multichannel activation",
    h1: "B2B email and SMS campaigns",
    introduction:
      "We prepare and run email and SMS sequences consistent with your target, your offer and the maturity level of each segment.",
    suitableFor: [
      "Companies that want to activate a prospect database",
      "Teams following up with engaged or inactive contacts",
      "Offer launches that need a measurable sequence",
    ],
    deliverables: [
      "Database segmentation and campaign plan",
      "Copywriting of messages and follow-up sequences",
      "Send setup and link checks",
      "SMS follow-up of relevant segments",
      "Reporting on sends, clicks and useful replies",
    ],
    process: [
      ["Segmentation", "Splitting contacts by target, maturity and priority."],
      ["Sequence", "Writing the messages, timing and calls to action."],
      ["Sending", "Setup, checks and gradual launch of the campaign."],
      ["Optimization", "Reading the signals, targeted follow-ups and results review."],
    ],
    faqs: [
      ["Can you use our database?", "Yes, after checking its structure, its relevance and the conditions under which it can be activated."],
      ["How do you avoid generic messages?", "Sequences are tailored to segments, their challenges and the expected action, without overloading the messages."],
      ["Which results are measured?", "Reporting tracks sends, opens when available, clicks, replies, unsubscribes and signals passed on to sales reps."],
    ],
    related: [
      [en("/services/outbound-marketing-b2b"), "B2B outbound marketing"],
      [en("/services/fichier-prospection-b2b"), "B2B prospect database"],
      [en("/services/generation-leads-b2b"), "B2B lead generation"],
      [en("/offres"), "Email and SMS pricing"],
    ],
  },
};
