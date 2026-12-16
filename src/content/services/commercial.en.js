/*
 * English version of commercial.js: long editorial content of /en/services/sales, the hub page of
 * the "sales prospecting" pole. Same export and same shape. Article links keep their French URL
 * (articles exist in French only) and say "(in French)". No figures, no client results.
 */
const link = ([href, text], label) => ({ href, text: label ?? text });

const SERVICES = {
  externalisee: ["/en/services/outsourced-sales-prospecting", "outsourced sales prospecting"],
  generationLeads: ["/en/services/b2b-lead-generation", "B2B lead generation"],
  teleprospection: ["/en/services/b2b-telemarketing", "B2B telemarketing"],
  priseRdv: ["/en/services/b2b-appointment-setting", "B2B appointment setting"],
  outbound: ["/en/services/b2b-outbound-marketing", "B2B outbound marketing"],
  marqueBlanche: ["/en/services/white-label-sales", "outsourced sales force"],
  fichier: ["/en/services/b2b-prospect-database", "B2B prospect database"],
  qualification: ["/en/services/b2b-lead-qualification", "B2B lead qualification"],
  campagnes: ["/en/services/b2b-email-sms-campaigns", "B2B email and SMS campaigns"],
  offres: ["/en/pricing", "Offers and pricing"],
};

// Articles are in French only: French URL, English title, marked "(in French)".
const article = (slug, title) => [`/actualites/${slug}`, `${title} (in French)`];

const ARTICLES = {
  kpiProspection: article(
    "kpi-prospection-commerciale-mesurer-et-piloter-la-performance-mocznw1b",
    "Sales prospecting KPIs: measuring and managing performance",
  ),
  coldEmailing: article(
    "cold-emailing-b2b-france-la-strategie-gagnante-en-2024-mlywxerj",
    "B2B cold emailing in France: the winning strategy",
  ),
  prospectionPme: article(
    "prospection-commerciale-pme-les-strategies-incontournables-mmix31os",
    "Sales prospecting for SMEs: the essential strategies",
  ),
  vraiCout: article(
    "internaliser-ou-externaliser-sa-prospection-le-vrai-cout",
    "In-house or outsourced prospecting: the real cost",
  ),
};

export const COMMERCIAL_CONTENT = {
  sections: [
    {
      title: "What B2B sales prospecting covers",
      paragraphs: [
        "B2B sales prospecting covers the actions that allow a company to find new business customers: identifying the relevant companies and decision-makers, contacting them, understanding their need, then handing over to the sales team that closes the deal. It is a chain, and it is only as strong as its weakest link.",
        "When prospecting \"doesn't work\", the cause almost always lies at a specific stage: a target that is too broad, a poor-quality database, generic messages, qualification that lets through contacts who are not ready, or meetings poorly received on the sales side. Our services match these stages, and you can choose just one or all of them.",
      ],
    },
    {
      title: "Which service for which need?",
      paragraphs: [
        "Rather than presenting a list of services, here is how to choose based on your starting point.",
      ],
      items: [
        {
          title: "You have no contacts to call",
          text: [
            "You need a targeted, verified, ready-to-use database. See ",
            link(SERVICES.fichier),
            ".",
          ],
        },
        {
          title: "You have contacts, but few replies",
          text: [
            "The problem often lies in the messages and channels. ",
            link(SERVICES.campagnes, "Email and SMS campaigns"),
            " and ",
            link(SERVICES.outbound),
            " work on sequences, targeting and follow-ups.",
          ],
        },
        {
          title: "You have leads, but they are uneven",
          text: [
            "A ",
            link(SERVICES.qualification, "qualification"),
            " process (calls, scoring against your criteria) sorts the contacts so that only those who are ready are passed on.",
          ],
        },
        {
          title: "You want meetings in your sales reps' calendars",
          text: [
            link(SERVICES.priseRdv, "B2B appointment setting"),
            " takes the process all the way to a scheduled, briefed conversation, supported by ",
            link(SERVICES.teleprospection, "telemarketing"),
            " for qualification.",
          ],
        },
        {
          title: "You want a complete, end-to-end setup",
          text: [
            link(SERVICES.externalisee, "Outsourced sales prospecting"),
            " entrusts targeting, outreach, qualification and handoff to a dedicated team.",
          ],
        },
        {
          title: "You also want to delegate selling",
          text: [
            "An ",
            link(SERVICES.marqueBlanche),
            " represents your brand to prospects, all the way to the closing stages.",
          ],
        },
      ],
      closing: [
        [
          "Unsure which to choose? Our ",
          link(SERVICES.generationLeads),
          " page describes the whole chain, and a free audit of your current prospecting helps identify the stage to address first.",
        ],
      ],
    },
    {
      title: "A prospecting journey, from data to meeting",
      items: [
        {
          title: "1. Target and criteria",
          text: "Define the ideal customer and write down what a qualified lead is for your company. This step prevents most later disagreements.",
        },
        {
          title: "2. Data",
          text: "Build or clean up the contact database: targeted, verified, deduplicated, with the origin of the data recorded.",
        },
        {
          title: "3. Messages and sequences",
          text: "Write messages tailored to each segment and choose the order of channels (email, LinkedIn, phone, SMS).",
        },
        {
          title: "4. Outreach and follow-up",
          text: "Launch the sequences, track every reply in the CRM, follow up at the right time, stop as soon as a contact replies or declines.",
        },
        {
          title: "5. Qualification and handoff",
          text: "Check the need, the timeline and the contact's role, then hand over to your sales reps with a written brief.",
        },
        {
          title: "6. Measurement and adjustment",
          text: [
            "Track what matters (qualified leads, meetings held, opportunities) and make corrections every week. See our article on ",
            link(ARTICLES.kpiProspection, "prospecting KPIs (in French)"),
            ".",
          ],
        },
      ],
    },
    {
      title: "In-house, outsourced or hybrid?",
      paragraphs: [
        "There is no universal right answer. Prospecting in-house gives you full control and in-depth product knowledge, but requires hiring, training, tools and time before reaching a steady pace. Outsourcing lets you start quickly with a method and tools already in place, at the cost of a period during which the external team learns your offer.",
        [
          "Many companies choose a hybrid setup: an external team launches the market and validates the pitch, then the company brings all or part of it in-house once the method has proven itself. We cover this choice in detail in the article ",
          link(ARTICLES.vraiCout),
          " and on our ",
          link(SERVICES.externalisee, "outsourced sales prospecting page"),
          ".",
        ],
      ],
    },
    {
      title: "The most costly mistakes",
      items: [
        {
          title: "A target that is too broad",
          text: "The vaguer the target, the more contacts you need for a result, and the more generic the messages become.",
        },
        {
          title: "Volume before data quality",
          text: "An unverified database wastes callers' time and damages the sender's image.",
        },
        {
          title: "The same message for everyone",
          text: "A decision-maker in industry and the owner of a services SME don't have the same problems. A message that speaks to their situation gets read; a generic message gets ignored.",
        },
        {
          title: "No definition of a qualified lead",
          text: "Without written criteria, marketing and sales are not talking about the same thing, and no one can say whether the setup is working.",
        },
        {
          title: "Following up with someone who has already replied",
          text: "An automatic follow-up sent after a human reply, or after a refusal, costs trust.",
        },
        {
          title: "Not handling leads in time",
          text: "An interested contact who is only called back after several days is often a lost contact.",
        },
      ],
    },
  ],

  faqTitle: "B2B sales prospecting: your questions",
  faqs: [
    [
      "Where should you start if you don't prospect yet?",
      "With the target and the criteria: who do you want to convince, and how will you recognize a contact who deserves a meeting? An audit of your situation then lets you choose between a database, campaigns, qualification or a complete setup.",
    ],
    [
      "Which channels should you use in B2B prospecting?",
      "A sequence of email, LinkedIn and phone generally gives the most consistent results: writing opens the door, the phone qualifies. SMS is used for reminders and confirmations. The share of each channel depends on your target.",
    ],
    [
      "How quickly does a campaign start?",
      "Campaigns can start within 7 days once the targeting and messages have been approved.",
    ],
    [
      "Can several services be combined?",
      "Yes, it is even common: for example a targeted database, email and LinkedIn campaigns, then qualification calls and appointment setting. The services fit together along the chain described above.",
    ],
    [
      "How can you avoid harming your image when prospecting?",
      "By targeting precisely, writing messages related to the recipient's role, limiting the number of follow-ups, always offering a simple way to unsubscribe and stopping all contact as soon as they ask.",
    ],
    [
      "Where can I find the prices?",
      [
        "Each offer shows its price and billing method on the ",
        link(SERVICES.offres),
        " page.",
      ],
    ],
  ],

  related: {
    articles: [
      [...ARTICLES.prospectionPme, "Structuring prospecting as an SME."],
      [...ARTICLES.kpiProspection, "The metrics for managing prospecting."],
      [...ARTICLES.coldEmailing, "Running successful prospecting email campaigns."],
    ],
  },
};
