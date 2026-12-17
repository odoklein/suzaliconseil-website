import { ARTICLES, SERVICES } from "../../lib/internal-links";
import { localizedPath } from "../../lib/i18n/routes";

/*
 * English long-form content of /en/services/b2b-lead-generation (rendered by ServiceLongForm).
 * Same shape as generation-leads-b2b.js. Same rules: no figure that is not already published,
 * no client result, no criticism of competitors. Articles exist in French only: their label says so.
 */
const service = ([frHref], text) => ({ href: localizedPath(frHref, "en"), text });
const article = ([href], text) => ({ href, text: `${text} (in French)` });

export const GENERATION_LEADS_CONTENT = {
  sections: [
    {
      title: "What B2B lead generation covers",
      paragraphs: [
        "B2B lead generation covers every action used to identify decision-makers who are likely to need your offer, contact them, then pass on to your sales reps those who show genuine interest. It is not just about collecting contacts: a name and an email address do not make a lead.",
        "So that marketing, prospecting and sales all mean the same thing, we distinguish four levels. A contact is a person identified in a database. A lead is a contact who has shown interest, through a reply, a conversation or a request. A qualified lead is a lead whose need, role in the decision, timeline and budget have been checked against criteria written down in advance. An opportunity is a qualified lead that your team agrees to pursue in its pipeline.",
        "These definitions prevent a classic disagreement: leads seen as plentiful on one side and unusable on the other. That is why the first piece of work, before anything is sent, is to write down with you what a qualified lead means in your company.",
      ],
    },
    {
      title: "The channels, and when to use them",
      paragraphs: [
        "No single channel is enough. Each has a role, and it is chaining them in a single sequence that produces consistent results.",
      ],
      items: [
        {
          title: "Email, to reach widely with a tailored message",
          text: [
            "Cold emailing makes it possible to reach many decision-makers with a message written for their role. It opens the conversation but qualifies poorly: a brief reply does not tell you whether the need exists. We detail the method in our article on ",
            article(ARTICLES.coldEmailing, "B2B cold emailing"),
            ".",
          ],
        },
        {
          title: "LinkedIn, to confirm and personalize",
          text: "Useful to check the person's position, personalize the approach and create a first touchpoint before or after an email. It calls for short, understated messages and a reasonable pace.",
        },
        {
          title: "The phone, to understand the need",
          text: [
            "It is the most reliable channel for grasping a need, handling an objection and checking the timeline and the contact's place in the decision. It is what turns a reply into a qualified lead, as we describe on the ",
            service(SERVICES.teleprospection, "B2B telemarketing"),
            " page.",
          ],
        },
        {
          title: "SMS, to remind and confirm",
          text: "Reserved for reminders and confirmations, with contacts who have already been in touch with you and with their consent. It complements the other channels; it does not open the relationship.",
        },
        {
          title: "Content and SEO, for prospects who are already searching",
          text: [
            "Articles, guides and service pages attract visitors who are already looking for a solution. This lever is slower but lasting, and it feeds the same sequences. It falls under our ",
            service(SERVICES.seoAcquisition, "B2B SEO and digital acquisition"),
            " offer.",
          ],
        },
      ],
      closing: [
        "One common-sense rule applies to any multichannel sequence: as soon as a contact replies, automated sending stops and a person takes over the conversation.",
      ],
    },
    {
      title: "Our method, step by step",
      paragraphs: [
        "The method comes down to five steps. Each produces a deliverable that you can review and correct before moving on to the next.",
      ],
      items: [
        {
          title: "1. Scoping and ideal customer",
          text: "We define the ideal customer with you: industry, company size, the decision-maker's role, the situation that triggers a purchase. We start from the deals you have already won, because they show who really buys better than assumptions do. We also write down the criteria that turn a contact into a qualified lead.",
        },
        {
          title: "2. Targeted data",
          text: [
            "We build or clean the contact database: targeted at your ideal customer, verified, deduplicated, with the source of the data kept so that the people contacted can be informed of it. If you already have a database, we use it; otherwise, our ",
            service(SERVICES.fichier, "B2B prospect database"),
            " offer builds it.",
          ],
        },
        {
          title: "3. Messages and sequences",
          text: "We write the messages and the call script for each segment, then you approve them before anything is sent. A generic message is an ignored message: each segment receives arguments that speak to its situation.",
        },
        {
          title: "4. Activation and tracking",
          text: "The sequences start, every reply is tracked contact by contact in SuzaLink CRM, and a weekly check-in allows adjustments. Messages and segments that produce no useful reply are rewritten or removed rather than left running.",
        },
        {
          title: "5. Qualification and handover",
          text: [
            "Interested contacts are called and qualified against your criteria. The lead is passed to your sales reps with its record: context, stated need, contact, agreed next step. For contacts already in your database, the ",
            service(SERVICES.qualification, "B2B lead qualification"),
            " page describes this same qualification work.",
          ],
        },
      ],
    },
    {
      title: "When to work with us",
      paragraphs: [
        "Outsourced lead generation is especially suited to five situations.",
      ],
      items: [
        {
          title: "You don't have structured prospecting yet",
          text: "The CEO or a sales rep prospects between two meetings, and the pace is irregular. A dedicated program provides a cadence that a sales calendar cannot.",
        },
        {
          title: "You are launching an offer or entering a new market",
          text: "Testing a market before assigning sales reps to it lets you validate the pitch and the target at lower risk.",
        },
        {
          title: "Your team lacks time to prospect",
          text: "When sales reps spend more time looking for contacts than selling, delegating the research and the first approach gives them back selling time.",
        },
        {
          title: "Your contact database is dormant",
          text: "Reactivating former contacts with a relevant message is often faster than finding new ones.",
        },
        {
          title: "You are hesitating before hiring",
          text: [
            "Before hiring an inside sales rep, measuring what an outsourced program brings in helps you decide. Our article ",
            article(ARTICLES.vraiCout, "Insourcing or outsourcing your prospecting: the real cost"),
            " details this trade-off.",
          ],
        },
      ],
      closing: [
        "Conversely, a lead generation program produces few results if the offer is not yet clear or if no one can quickly handle the leads passed on. We say so at kickoff rather than launching a campaign that could not succeed.",
      ],
    },
    {
      title: "Measuring lead generation",
      paragraphs: [
        "Measure what matters for your revenue rather than vanity metrics. An email's open rate, for example, has become unreliable and says nothing about the recipient's need.",
      ],
      items: [
        {
          title: "Qualified leads passed on",
          text: "The number of leads that meet your written criteria, not the number of contacts reached.",
        },
        {
          title: "Conversion from one stage to the next",
          text: "Reply, lead, meeting, opportunity: the conversion rate between two stages shows where the program gets stuck.",
        },
        {
          title: "Cost per qualified lead",
          text: "The program's total budget divided by the number of qualified leads, then compared with the cost per opportunity and the value of a sale for you.",
        },
        {
          title: "How quickly your sales reps follow up",
          text: "A lead handled late loses value. This delay is also measured on the client side, and it matters as much as the quality of the lead.",
        },
        {
          title: "Feedback from your sales reps",
          text: "Their assessment of the quality of the leads received refines the qualification criteria week after week.",
        },
      ],
      closing: [
        ["We detail these metrics in the article ", article(ARTICLES.kpiProspection, "Sales prospecting KPIs: measuring and managing performance"), "."],
      ],
    },
    {
      title: "B2B prospecting and GDPR",
      paragraphs: [
        "In B2B, contacting a professional about their business is allowed, provided you inform them of where their data comes from and respect their right to object. In practice: sourced data, a message related to the recipient's role, a simple way to unsubscribe in every message, and immediate handling of any objection.",
        "The rules differ by channel (email, phone, SMS) and by the recipient's situation. For a specific case, consult your legal advisor or the resources of the CNIL (the French data protection authority); we adapt the method to your constraints.",
      ],
    },
  ],

  faqTitle: "B2B lead generation: your questions",
  faqs: [
    [
      "What is the difference between a lead, a qualified lead and a meeting?",
      "A lead is a contact who has shown interest. A qualified lead is a lead whose need, timeline, budget and role in the decision have been checked against your criteria. A meeting is the next step: a conversation booked with your sales reps. Not every lead leads to a meeting, and that is normal.",
    ],
    [
      "How long does it take for a campaign to start?",
      "Campaigns are live within 7 days once the targeting and messages are approved with you. The weekly check-in is then used to adjust the targeting, the messages and the channels.",
    ],
    [
      "Do I need to provide a prospect database?",
      [
        "It is not mandatory. You can hand us your contact database; otherwise we build a database targeted at your ideal customer. This service is described on the ",
        service(SERVICES.fichier, "B2B prospect database"),
        " page.",
      ],
    ],
    [
      "Who decides what a qualified lead is?",
      "You, with us, at kickoff. The criteria are written down before the first send (budget, authority, need, timeline, adapted to the way you sell) and each lead is passed on with the answers obtained against these criteria.",
    ],
    [
      "Outsourced lead generation or an in-house team?",
      [
        "Outsourcing lets you start quickly, without hiring, with a method and tools already in place. In-house remains preferable when the sale requires very specialized product expertise from the first contact. Many companies outsource to validate a market, then hire. See ",
        service(SERVICES.externalisee, "Outsourced sales prospecting"),
        ".",
      ],
    ],
    [
      "What happens if a contact refuses or asks not to be contacted again?",
      "They are removed from the sequence, their request is recorded and applied immediately, and no follow-up is sent.",
    ],
    [
      "Where can I find the prices?",
      [
        "Each offer shows its price and how it is billed on the ",
        service(SERVICES.offres, "Offers and pricing"),
        " page. A free audit of your current prospecting helps define the need before you choose.",
      ],
    ],
  ],

  related: {
    services: [
      [localizedPath(SERVICES.qualification[0], "en"), "B2B lead qualification", "Calls and scoring to turn your contacts into usable leads."],
      [localizedPath(SERVICES.fichier[0], "en"), "B2B prospect database", "A targeted, verified database, ready to import into your CRM."],
      [localizedPath(SERVICES.priseRdv[0], "en"), "B2B appointment setting", "Qualified meetings booked in your sales reps' calendars."],
      [localizedPath(SERVICES.outbound[0], "en"), "B2B outbound marketing", "Cold email, LinkedIn and multichannel prospecting run for you."],
      [localizedPath(SERVICES.leadsParis[0], "en"), "Lead generation agency in Paris", "The same approach applied to companies in Paris and Île-de-France."],
    ],
    articles: [
      [ARTICLES.choisirAgenceLeads[0], "B2B lead generation agency: how to choose the right one (in French)", "The useful criteria for choosing a lead generation provider."],
      [ARTICLES.leadsIndustrie[0], "B2B lead generation in industry: high-impact strategies (in French)", "Adapting lead generation to industrial sales cycles."],
      [ARTICLES.kpiProspection[0], "Sales prospecting KPIs: measuring and managing performance (in French)", "The metrics to track to manage prospecting."],
    ],
  },
};
