import { ARTICLES, SERVICES } from "../../lib/internal-links";
import { localizedPath } from "../../lib/i18n/routes";

/*
 * English long-form content of /en/services/white-label-sales (rendered by ServiceLongForm).
 * Same shape as marque-blanche.js. Translation only: no figure, no price, no client result,
 * no unconfirmed policy. Articles exist in French only: their label says so.
 */
const service = ([frHref], text) => ({ href: localizedPath(frHref, "en"), text });
const article = ([href], text) => ({ href, text: `${text} (in French)` });

export const MARQUE_BLANCHE_CONTENT = {
  sections: [
    {
      title: "What white-label selling means",
      paragraphs: [
        "White-label selling means entrusting part of your sales process to an external team while keeping your own identity in front of the customer. The sales reps introduce themselves under your brand, use your tools (email, CRM, scripts, terms of sale) and follow your rules. For the person they speak with, there is only one company on the other side: yours.",
        "This approach differs from simply subcontracting prospecting. Here, the external team can go further in the sales cycle: presenting the offer, answering objections, following up on quotes, negotiating within the agreed framework, managing the portfolio. It becomes part of your organization rather than working alongside it.",
      ],
    },
    {
      title: "What you delegate, what stays with you",
      paragraphs: [
        "Delegating does not mean giving up control. The split is written down before kickoff.",
      ],
      items: [
        {
          title: "What is delegated",
          text: "Handling the opportunities you entrust to us: first conversations, presenting the offer, following up on quotes, follow-ups, negotiation within the agreed scope, updating the CRM after each conversation.",
        },
        {
          title: "What stays with you",
          text: "Sales strategy, prices and terms, authorized discounts, the commitments that can be made on the company's behalf. Beyond the written framework, the decision is yours.",
        },
        {
          title: "What is shared",
          text: "The pipeline, feedback from the field, how the pitch evolves. The external team reports what it hears from prospects, which feeds into your offer.",
        },
      ],
    },
    {
      title: "When this approach makes sense",
      paragraphs: [
        "It is especially suited when you have opportunities to handle but not enough sales capacity to do so at the right pace.",
      ],
      items: [
        {
          title: "Your leads pile up faster than you can handle them",
          text: [
            "Extra hands handle the flow before contacts go cold. If your leads are not yet qualified, ",
            service(SERVICES.qualification, "B2B lead qualification"),
            " can come before this step.",
          ],
        },
        {
          title: "Your business is seasonal",
          text: "Increasing or reducing capacity by period avoids hiring for a peak, then carrying a fixed cost during the quiet periods.",
        },
        {
          title: "You are launching a market or an offer",
          text: "A team in place quickly lets you test without committing to long hiring processes.",
        },
        {
          title: "Your customer portfolio needs follow-up",
          text: "Regular follow-up of existing accounts detects growth opportunities and signs of churn before it is too late.",
        },
      ],
      closing: [
        "Conversely, this approach is less suited to sales that rely entirely on the CEO's personal relationships, or to those that require very rare technical expertise from the first contact. We say so at kickoff, because it would be a waste of time for everyone.",
      ],
    },
    {
      title: "Setting it up, step by step",
      items: [
        {
          title: "1. Immersion in your offer",
          text: "The team learns your offer, your typical customers, your arguments, your recurring objections and the cases where the conversation should be handed over to an expert on your side.",
        },
        {
          title: "2. Written ground rules",
          text: "Scope entrusted, authorized discounts and terms, response times, situations escalated to you, tone to use. Nothing is decided verbally.",
        },
        {
          title: "3. Access to your tools",
          text: "Email, CRM, calendar, scripts: the team works with your tools and by your rules.",
        },
        {
          title: "4. Supervised start",
          text: "The first conversations are closely monitored: the pitch and the answers are adjusted with you before ramping up.",
        },
        {
          title: "5. Regular management",
          text: "A weekly report presents the conversations, quotes and signed deals. A regular review adjusts the scope, the capacity and the pitch.",
        },
      ],
    },
    {
      title: "Framework and responsibility",
      paragraphs: [
        "The sales reps act on your behalf, with your consent, and make no commitment outside the agreed framework.",
        "The contractual relationship remains your company's: you are the one who signs, who delivers and who is accountable for the promises made. Hence the importance of the rules written down in the previous step.",
      ],
    },
    {
      title: "Managing an outsourced sales force",
      paragraphs: [
        "As with an in-house team, management focuses on pipeline progress and the quality of conversations, not on raw activity.",
      ],
      items: [
        {
          title: "Opportunities taken over and their progress",
          text: "How many opportunities have been taken on, what stage they are at, and for how long.",
        },
        {
          title: "Conversion rate between stages",
          text: "Presentation, quote, negotiation, signature: the stage where opportunities stall shows where to act.",
        },
        {
          title: "Quality of conversations",
          text: "Review of emails and feedback from your teams: figures alone don't tell you whether the pitch is right.",
        },
        {
          title: "Reasons for losses",
          text: [
            "Why an opportunity does not close is the most useful information for your offer. The tracking principles are described in our article on ",
            article(ARTICLES.kpiProspection, "prospecting KPIs"),
            ".",
          ],
        },
      ],
    },
    {
      title: "In-house, outsourced or hybrid",
      paragraphs: [
        [
          "An outsourced sales force does not rule out an in-house team: many companies use it to absorb a peak, launch a market or validate a pitch before hiring. Our article ",
          article(ARTICLES.vraiCout, "Insourcing or outsourcing your prospecting: the real cost"),
          " compares the options, and the ",
          service(SERVICES.externalisee, "Outsourced sales prospecting"),
          " page describes the full prospecting program that comes before the sale.",
        ],
      ],
    },
  ],

  faqTitle: "Outsourced sales force: your questions",
  faqs: [
    [
      "Under which brand do the sales reps introduce themselves?",
      "Under yours: they use your tools and follow your rules. The precise arrangements are decided with you before kickoff.",
    ],
    [
      "Can capacity be increased or reduced?",
      "Yes, that is one of the benefits of this approach: capacity adjusts to your business and its seasonality, under the conditions set in the contract.",
    ],
    [
      "What do we need to get started?",
      "A clear offer, opportunities to handle, access to your tools and a person on your side who approves the pitch and answers questions. A free audit lets us check these conditions before any commitment.",
    ],
    [
      "Where can I find the prices?",
      [
        "On the ",
        service(SERVICES.offres, "Offers and pricing"),
        " page, each offer shows its price and how it is billed.",
      ],
    ],
  ],

  related: {
    services: [
      [localizedPath(SERVICES.externalisee[0], "en"), "Outsourced sales prospecting", "A dedicated team from prospecting to handover."],
      [localizedPath(SERVICES.teleprospection[0], "en"), "B2B telemarketing", "The calls that qualify needs and open the conversation."],
      [localizedPath(SERVICES.priseRdv[0], "en"), "B2B appointment setting", "Qualified meetings in your sales reps' calendars."],
      [localizedPath(SERVICES.qualification[0], "en"), "B2B lead qualification", "Sorting your leads before handing them to sales."],
    ],
    articles: [
      [ARTICLES.vraiCout[0], "Insourcing or outsourcing your prospecting: the real cost (in French)", "Outsource or hire: the trade-off."],
      [ARTICLES.prixAgence[0], "Cost of a B2B prospecting agency: what to budget (in French)", "What a B2B prospecting agency costs."],
      [ARTICLES.kpiProspection[0], "Sales prospecting KPIs: measuring and managing performance (in French)", "Managing sales activity with the right metrics."],
    ],
  },
};
