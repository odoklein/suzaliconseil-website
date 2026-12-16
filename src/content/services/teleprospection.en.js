import { ARTICLES, SERVICES } from "../../lib/internal-links";
import { localizedPath } from "../../lib/i18n/routes";

/*
 * English long-form content of /en/services/b2b-telemarketing (rendered by ServiceLongForm).
 * Same shape as teleprospection.js. Translation only: no figure that is not already on the
 * French page, no client result. Articles exist in French only: their label says so.
 */
const service = ([frHref], text) => ({ href: localizedPath(frHref, "en"), text });
const article = ([href], text) => ({ href, text: `${text} (in French)` });

export const TELEPROSPECTION_CONTENT = {
  sections: [
    {
      title: "B2B telemarketing today",
      paragraphs: [
        "B2B telemarketing means calling business decision-makers, chosen because they fit your offer, to understand their situation and, if it is a good fit, agree on a meeting. It has nothing to do with mass cold calling: an effective B2B call relies on a narrow target, a specific reason to call and a contact who has a say in the decision.",
        "The phone remains the most reliable channel for qualifying a need. An email can open the door; only a conversation can confirm whether the need exists, whether it is urgent, and who else is involved in the decision. That is why we almost always combine it with email and LinkedIn rather than using it on its own.",
      ],
    },
    {
      title: "What happens before the first call",
      paragraphs: [
        "In practice, the quality of a calling campaign is decided upstream. A successful call requires three kinds of preparation, which we carry out with you before picking up the phone.",
      ],
      items: [
        {
          title: "A precise target",
          text: [
            "Industry, company size, the contact's role, the situation that makes your offer relevant. The vaguer the target, the more calls it takes to get a result. Building the database is described on the ",
            service(SERVICES.fichier, "B2B prospect database"),
            " page.",
          ],
        },
        {
          title: "A script that serves as a framework, not a text to read",
          text: "It sets out the opening, the qualification questions, the answers to common objections and how to suggest a meeting. It is approved with you before the first call, then adjusted based on real conversations.",
        },
        {
          title: "Callers trained on your offer",
          text: "They are briefed on your business, your typical customers and your arguments, so they can answer basic questions without improvising. When a question goes beyond their scope, they say so and suggest discussing it with your sales reps.",
        },
      ],
    },
    {
      title: "How a call unfolds",
      items: [
        {
          title: "1. The opening",
          text: "A few seconds to say who is calling, why, and to ask whether it is a good time. A clear, honest opening is better than a clever line.",
        },
        {
          title: "2. The opening questions",
          text: "Understanding the contact's situation before talking about the offer: how they handle the issue today, what bothers them, what is planned.",
        },
        {
          title: "3. Qualification",
          text: "Checking the need, the timeline, the budget and the person's role in the decision, against the criteria set with you at kickoff.",
        },
        {
          title: "4. Proposing a meeting",
          text: "If the need exists, proposing a specific time slot with the right person on your team, rather than a vague “let's talk again sometime”.",
        },
        {
          title: "5. The call report",
          text: "Every call is logged in the CRM: contact, stated need, objections heard, agreed next step. For every meeting booked, your sales reps receive a written brief before the conversation.",
        },
      ],
    },
    {
      title: "The most common objections",
      paragraphs: [
        "Objections are part of the call, and anticipating them is the best preparation. Here are the ones that come up most often, and the mindset with which we handle them.",
      ],
      items: [
        {
          title: "“Send me an email”",
          text: "Sometimes it is a polite way to end the call, sometimes a genuine request. We ask what the person would like to find in it, and we send a short message on that specific point, with a clear next step.",
        },
        {
          title: "“I don't have time”",
          text: "We don't argue. We suggest a later slot, at a time that suits them, rather than insisting.",
        },
        {
          title: "“We already have a provider”",
          text: "A reason to talk, not a flat refusal: we try to understand what works, what could work better, and to remain available.",
        },
        {
          title: "“Now is not the right time” or “no budget”",
          text: "We ask when the question will come up, and we note the date to get back in touch. A well-logged “not now” is a useful contact.",
        },
        {
          title: "“I'm not the one who decides”",
          text: "We ask who the right person is and whether the contact can make the introduction. An internal referral is often worth more than a direct call to senior management.",
        },
      ],
      closing: [
        "In every case, a clear refusal is respected and logged: the contact is not followed up again.",
      ],
    },
    {
      title: "Phone, email, LinkedIn: combining them",
      paragraphs: [
        [
          "A cold call with no prior contact works less well than a call preceded by a message. So we chain the channels: an email or a LinkedIn invitation prepares the ground, the call qualifies, a written follow-up summarizes the conversation. The principle behind this sequence is detailed in our article on ",
          article(ARTICLES.strategieOutbound, "B2B outbound strategy"),
          ", and on the ",
          service(SERVICES.outbound, "B2B outbound marketing"),
          " page.",
        ],
        "As soon as a contact replies or asks not to be contacted again, the other channels stop. An automated follow-up sent after a human reply damages trust more than it wins contacts.",
      ],
    },
    {
      title: "Measuring a calling campaign",
      paragraphs: [
        "The number of calls made only measures activity. To know whether a campaign works, track the whole chain.",
      ],
      items: [
        {
          title: "Decision-makers reached",
          text: "The share of calls that lead to a real conversation with the right person. A low rate points to a problem with the database or the calling hours.",
        },
        {
          title: "Qualified conversations",
          text: "Those in which the need, the timeline and the contact's role could be checked against your criteria.",
        },
        {
          title: "Meetings booked, then held",
          text: "The gap between the two measures how solid the qualification and confirmation are. It can be corrected.",
        },
        {
          title: "Opportunities created",
          text: [
            "The result that counts: what your sales reps turned into an opportunity. We review these figures with you every week; the metrics are described in ",
            article(ARTICLES.kpiProspection, "Sales prospecting KPIs: measuring and managing performance"),
            ".",
          ],
        },
      ],
    },
    {
      title: "Business calls and compliance",
      paragraphs: [
        "Calling a professional about their business is allowed, provided you respect their right to refuse. In practice: introduce yourself clearly, state the reason for the call, never call back anyone who has asked not to be called, and keep a record of where the data used comes from. The precise rules depend on the recipient's situation; for a specific case, consult your legal advisor or the resources of the CNIL (the French data protection authority).",
      ],
    },
  ],

  faqTitle: "B2B telemarketing: your questions",
  faqs: [
    [
      "Who makes the calls?",
      "Callers trained on your offer and your targets, supervised by a management team. They rely on a script approved with you and on a written brief about your business.",
    ],
    [
      "Can we approve the script before launch?",
      "Yes. The script, like the sequences, is approved with you before the first call, then adjusted as real conversations come in.",
    ],
    [
      "How long does it take to launch a campaign?",
      "Calls start within 7 days once the targeting is approved. This period runs from the moment we have the approved target, database and script.",
    ],
    [
      "What is the difference between telemarketing and appointment setting?",
      [
        "Telemarketing refers to the channel: the call. Appointment setting refers to the result sought: a qualified meeting in your sales reps' calendars. The two overlap; see the ",
        service(SERVICES.priseRdv, "B2B appointment setting"),
        " page.",
      ],
    ],
    [
      "Do we receive a report on the calls?",
      "Yes. Calls are logged in the CRM, and a weekly report presents the contacts reached, the conversations, the objections encountered and the meetings booked.",
    ],
    [
      "Do we need a prospect database?",
      [
        "You can hand us your own database, or we build a targeted one: see ",
        service(SERVICES.fichier, "B2B prospect database"),
        ".",
      ],
    ],
    [
      "Where can I see the prices?",
      [
        "On the ",
        service(SERVICES.offres, "Offers and pricing"),
        " page, each offer shows its price and how it is billed.",
      ],
    ],
  ],

  related: {
    services: [
      [localizedPath(SERVICES.priseRdv[0], "en"), "B2B appointment setting", "Qualified meetings booked in your sales reps' calendars."],
      [localizedPath(SERVICES.qualification[0], "en"), "B2B lead qualification", "Calling and scoring your existing leads to make them usable."],
      [localizedPath(SERVICES.generationLeads[0], "en"), "B2B lead generation", "Multichannel prospecting as a whole."],
      [localizedPath(SERVICES.marqueBlanche[0], "en"), "Outsourced sales force", "A team that represents your brand all the way to closing."],
    ],
    articles: [
      [ARTICLES.strategieOutbound[0], "B2B outbound strategy: succeeding at sales prospecting (in French)", "Building a sequence that combines email, LinkedIn and phone."],
      [ARTICLES.vraiCout[0], "Insourcing or outsourcing your prospecting: the real cost (in French)", "When to outsource rather than hire."],
      [ARTICLES.prospectionPme[0], "Sales prospecting for SMEs: the essential strategies (in French)", "Adapting prospecting to the size of an SME."],
    ],
  },
};
