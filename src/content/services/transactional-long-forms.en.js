/*
 * English version of transactional-long-forms.js, for the /en service pages rendered by
 * TransactionalServicePage. Same export and same shape; keys are the English page paths.
 * Article links keep their French URL (articles exist in French only) and say "(in French)".
 * Rules: no figure not published on the site, no client result, no price (see /en/pricing).
 */
const link = ([href, text], label) => ({ href, text: label ?? text });

const SERVICES = {
  externalisee: ["/en/services/outsourced-sales-prospecting", "outsourced sales prospecting"],
  generationLeads: ["/en/services/b2b-lead-generation", "B2B lead generation"],
  teleprospection: ["/en/services/b2b-telemarketing", "B2B telemarketing"],
  priseRdv: ["/en/services/b2b-appointment-setting", "B2B appointment setting"],
  outbound: ["/en/services/b2b-outbound-marketing", "B2B outbound marketing"],
  fichier: ["/en/services/b2b-prospect-database", "B2B prospect database"],
  qualification: ["/en/services/b2b-lead-qualification", "B2B lead qualification"],
  campagnes: ["/en/services/b2b-email-sms-campaigns", "B2B email and SMS campaigns"],
  seoAcquisition: ["/en/services/digital/seo-acquisition", "B2B SEO and digital acquisition"],
  strategieDigitale: ["/en/services/digital/digital-strategy", "B2B digital marketing strategy"],
  automatisation: ["/en/services/digital/development-automation", "development and AI automation"],
};

// Articles are in French only: French URL, English title, marked "(in French)".
const article = (slug, title) => [`/actualites/${slug}`, `${title} (in French)`];

const ARTICLES = {
  choisirAgenceLeads: article(
    "agence-de-generation-de-leads-b2b-comment-bien-choisir-mug25o6t",
    "B2B lead generation agency: how to choose the right one",
  ),
  kpiProspection: article(
    "kpi-prospection-commerciale-mesurer-et-piloter-la-performance-mocznw1b",
    "Sales prospecting KPIs: measuring and managing performance",
  ),
  fichierProspection: article(
    "le-fichier-prospection-b2b-cle-de-voute-de-votre-croissance-mlunw2ai",
    "The B2B prospect database: the cornerstone of your growth",
  ),
  coldEmailing: article(
    "cold-emailing-b2b-france-la-strategie-gagnante-en-2024-mlywxerj",
    "B2B cold emailing in France: the winning strategy",
  ),
  vraiCout: article(
    "internaliser-ou-externaliser-sa-prospection-le-vrai-cout",
    "In-house or outsourced prospecting: the real cost",
  ),
  strategieOutbound: article(
    "strategie-outbound-b2b-reussir-sa-prospection-commerciale-momocs1c",
    "B2B outbound strategy: succeeding at sales prospecting",
  ),
  outboundVsInbound: article(
    "agence-outbound-vs-inbound-quand-choisir-mug27mpp",
    "Outbound or inbound agency: when to choose which?",
  ),
  automatiserWorkflows: article(
    "5-strategies-efficaces-pour-automatiser-vos-workflows-de-prospection",
    "5 strategies to automate your prospecting workflows",
  ),
};

export const LONG_FORMS = {
  /* --------------------------------------------------------- outsourced marketing */
  "/en/services/outsourced-b2b-marketing": {
    sections: [
      {
        title: "What B2B marketing covers",
        paragraphs: [
          "B2B marketing covers everything that leads companies to know you, trust you and then contact you: defining who you are speaking to and what you promise, actively reaching out to the right people, publishing content that answers their questions, being found when they search, and following what happens next in the CRM.",
          "B2B sales cycles are longer and involve several people. Marketing is therefore less about triggering an immediate purchase than about staying present and credible throughout the decision process, until the moment a meeting makes sense.",
        ],
      },
      {
        title: "Why outsource it",
        paragraphs: [
          "Building a complete marketing department requires several skill sets: strategy, writing, SEO, emailing, prospecting, tools and measurement. Few SMEs can hire all of these skills, and a single person rarely covers them all.",
        ],
        items: [
          {
            title: "A fast start",
            text: "The team, tools and methods are already in place. You avoid months of hiring and ramp-up.",
          },
          {
            title: "Complementary skills",
            text: "You access different profiles without employing them all: strategy, outbound, content, SEO, automation.",
          },
          {
            title: "A clearer cost",
            text: "You know what is spent and what it produces, without salaries, tools and subscriptions scattered across several budget lines.",
          },
          {
            title: "A flexible scope",
            text: "You can start with a single channel, add or stop an action depending on results, or hand over a complete setup.",
          },
        ],
        closing: [
          [
            "The choice between in-house and outsourced depends on your situation. For prospecting, we cover it in detail in the article ",
            link(ARTICLES.vraiCout, "in-house or outsourced prospecting: the real cost (in French)"),
            ".",
          ],
        ],
      },
      {
        title: "The levers we can take on",
        paragraphs: [
          "Each lever has its own page. Here is how they fit together in a B2B marketing setup.",
        ],
        items: [
          {
            title: "Strategy and positioning",
            text: [
              "Clarify target, promise and messaging before investing in channels. This is the work of ",
              link(SERVICES.strategieDigitale),
              ", which sets the priorities and KPIs.",
            ],
          },
          {
            title: "Outbound prospecting",
            text: [
              "Reach the right decision-makers by email, LinkedIn and phone with sequences tailored to each segment. See ",
              link(SERVICES.outbound),
              " and ",
              link(SERVICES.campagnes, "email and SMS campaigns"),
              ".",
            ],
          },
          {
            title: "Content and SEO",
            text: [
              "Publish content that answers your buyers' questions and is found on Google. See ",
              link(SERVICES.seoAcquisition),
              ".",
            ],
          },
          {
            title: "Automation and tracking",
            text: [
              "Connect the tools, trigger follow-ups at the right time and keep the history of every exchange in the CRM. See ",
              link(SERVICES.automatisation),
              ".",
            ],
          },
          {
            title: "Qualification and meetings",
            text: [
              "Turn interest into actionable meetings, with a brief for the sales rep. See ",
              link(SERVICES.priseRdv),
              " and ",
              link(SERVICES.qualification, "lead qualification"),
              ".",
            ],
          },
        ],
      },
      {
        title: "One setup, from scoping to management",
        items: [
          {
            title: "1. Goals and KPIs",
            text: "We agree with you on what will be measured: qualified leads, meetings held, opportunities, rather than just visits or impressions.",
          },
          {
            title: "2. Priorities by channel",
            text: "We choose channels based on your target and your sales cycle, not on trends. One channel done well beats five barely touched.",
          },
          {
            title: "3. Approved production",
            text: "Messages, content and campaigns are written by the team, then submitted for your review before release.",
          },
          {
            title: "4. Weekly review",
            text: "A review every week of what was done, what got a response and what changes. Decisions are written down, not just discussed.",
          },
        ],
      },
      {
        title: "The mistakes we help you avoid",
        items: [
          {
            title: "Producing content unrelated to sales",
            text: "An article or a post should answer a question your prospects actually ask, and lead to an action.",
          },
          {
            title: "Adding channels without keeping them going",
            text: "B2B marketing pays off mostly through consistency. A sustainable pace beats a spectacular launch followed by a stop.",
          },
          {
            title: "Separating marketing and sales",
            text: "If the two teams don't share the same definition of a qualified lead, each judges the other on the wrong criteria. We set it together from the start.",
          },
          {
            title: "Only measuring what is easy to measure",
            text: [
              "Clicks and visits are reassuring but say nothing about sales. See our article on ",
              link(ARTICLES.kpiProspection, "sales prospecting KPIs (in French)"),
              ".",
            ],
          },
        ],
      },
    ],
    faqs: [
      ["Can we outsource only part of our marketing?", "Yes. Many companies start with a single lever, for example outbound prospecting or SEO, then widen the scope once the first results come in."],
      [
        "Outsourced marketing or a lead generation agency: what is the difference?",
        [
          "A ",
          link(SERVICES.generationLeads),
          " agency focuses on obtaining qualified contacts and meetings. Outsourced marketing also includes the positioning, content and SEO that feed that lead generation over time.",
        ],
      ],
      ["Is SEO included?", "It can be, depending on the scope chosen. SEO is a medium-term lever: it works alongside outbound, which produces conversations more quickly."],
    ],
    articles: [
      [...ARTICLES.strategieOutbound, "Structuring a B2B outbound approach."],
      [...ARTICLES.outboundVsInbound, "Choosing between outbound and inbound for your situation."],
      [...ARTICLES.automatiserWorkflows, "Automating the repetitive tasks of prospecting."],
    ],
  },

  /* ------------------------------------------------------------------- Paris */
  "/en/services/lead-generation-agency-paris": {
    sections: [
      {
        title: "A lead generation agency in Paris: what difference it makes",
        paragraphs: [
          "B2B lead generation is largely done remotely: email, LinkedIn and phone have no borders. What matters, for a target in Paris or Île-de-France, is knowing the area well: where the companies are, who decides, how head offices and local sites are organized.",
          "Being based in Paris also brings practical proximity: management meetings can be held in person if you prefer, and the team works in the same time zone and the same hours as your decision-makers.",
        ],
      },
      {
        title: "Targeting Paris and Île-de-France precisely",
        paragraphs: [
          "\"Paris\" covers very different realities depending on your offer. We set the area according to your market rather than aiming broadly.",
        ],
        items: [
          {
            title: "By geographic area",
            text: "Central Paris, the inner and outer suburban departments, or specific business hubs such as La Défense, La Plaine Saint-Denis or Paris-Saclay, depending on where your target is.",
          },
          {
            title: "By sector and size",
            text: "Services, industry, tech, healthcare, commercial real estate… Company size and sector change the decision-maker to contact and the message to deliver.",
          },
          {
            title: "By role",
            text: "The decision-maker is not the same depending on whether you sell to general management, finance, HR or IT. We target the role, not just the company.",
          },
          {
            title: "Head office or local site",
            text: "Many companies have their head office in Paris and make purchasing decisions elsewhere, or the other way round. We check where the decision is actually made before making contact.",
          },
        ],
      },
      {
        title: "How to choose a lead generation agency in Paris",
        paragraphs: [
          "B2B is not B2C: purchasing decisions take longer, involve several people and rest on rational criteria. Handling lead generation in-house requires time, tools and expertise that many companies do not have all at once. To compare agencies, six criteria help you decide.",
        ],
        items: [
          {
            title: "Verifiable B2B experience",
            text: "Ask for concrete examples in your sector or in related sectors, and how the results were achieved. Understanding of B2B challenges is not declared, it is observed.",
          },
          {
            title: "A method that combines several levers",
            text: "Outbound prospecting (phone, targeted emails, LinkedIn) and inbound levers (content, SEO) complement each other. The right mix depends on your target and your sales cycle.",
          },
          {
            title: "Clear reporting",
            text: "Insist on knowing what was done, what it produced and how the metrics are changing, with KPIs agreed in advance.",
          },
          {
            title: "Rigorous qualification",
            text: "Don't judge an agency by the volume of leads. Define with it what a qualified lead is (budget, authority, need, timeline) and check that this grid is applied.",
          },
          {
            title: "A partnership relationship",
            text: "Beyond skills, the quality of the collaboration matters: compatible values, a collaborative approach and a willingness to work over the long term.",
          },
          {
            title: "Knowledge of the local economy",
            text: "For a target in Paris or Île-de-France, knowing how companies, head offices and local sites are distributed makes for better targeting.",
          },
        ],
        closing: [
          [
            "Our article \"",
            link(ARTICLES.choisirAgenceLeads, "B2B lead generation agency: how to choose the right one?"),
            "\" (in French) covers this comparison in detail.",
          ],
        ],
      },
      {
        title: "Our lead generation method",
        paragraphs: [
          [
            "The method is the one used in our ",
            link(SERVICES.generationLeads),
            " offer, applied to your area.",
          ],
        ],
        items: [
          {
            title: "1. Scoping",
            text: "Your ideal customer based on your best deals, your value proposition, and a written definition of a qualified lead.",
          },
          {
            title: "2. Targeted database",
            text: [
              "Building or cleaning up a database of companies and decision-makers in the area, verified before use. See ",
              link(SERVICES.fichier),
              ".",
            ],
          },
          {
            title: "3. Multichannel sequences",
            text: "Email, LinkedIn and calls combined in a single sequence, with messages tailored to each segment and a limited number of follow-ups.",
          },
          {
            title: "4. Qualification",
            text: [
              "Replies are qualified against your criteria (need, timeline, role of the contact). See ",
              link(SERVICES.qualification),
              ".",
            ],
          },
          {
            title: "5. Meetings",
            text: [
              "Leads that are ready become meetings in your sales reps' calendars, with a written brief. See ",
              link(SERVICES.priseRdv),
              ".",
            ],
          },
        ],
      },
      {
        title: "For which kinds of companies?",
        items: [
          {
            title: "Companies that sell to Paris-based businesses",
            text: "Software publishers, firms, service providers: when the target is concentrated, a well-targeted local approach avoids spreading the effort across the whole country.",
          },
          {
            title: "Paris-based companies that want a partner close by",
            text: "If you prefer to meet the team that prospects on your behalf, proximity makes scoping and regular reviews easier.",
          },
          {
            title: "Companies testing the region before hiring",
            text: "An external team lets you confirm interest in the Paris market before assigning full-time sales reps to it.",
          },
        ],
        closing: [
          [
            "Targeting all of France? Our ",
            link(SERVICES.externalisee),
            " page describes the complete setup, whatever the area.",
          ],
        ],
      },
      {
        title: "Common mistakes in local prospecting",
        items: [
          {
            title: "Targeting \"Paris\" without criteria",
            text: "A geographic area alone is not a target. Without sector, size and role, messages stay generic.",
          },
          {
            title: "Neglecting data quality",
            text: "Decision-makers change jobs and companies. A database that is not re-verified wastes callers' time and damages sender reputation.",
          },
          {
            title: "Measuring volume rather than quality",
            text: [
              "The number of contacts handled and the number of meetings held don't say the same thing. See our article on ",
              link(ARTICLES.kpiProspection, "prospecting KPIs (in French)"),
              ".",
            ],
          },
        ],
      },
    ],
    faqs: [
      ["How long does it take to launch a campaign in Paris?", "Campaigns can start within 7 days once the targeting and messages have been approved with you."],
      ["Can we meet?", "Yes. Management meetings are held by video call or in person, as you prefer, in Paris."],
      [
        "What is the difference between lead generation and outsourced prospecting?",
        [
          "Lead generation aims to produce qualified contacts; ",
          link(SERVICES.externalisee),
          " describes the way of working together: an external team handles the process end to end, up to the meetings.",
        ],
      ],
      ["Do you comply with GDPR?", "Yes. Contacts are professionals approached about their role, the origin of their data is recorded, and any objection request is applied immediately."],
    ],
    articles: [
      [...ARTICLES.choisirAgenceLeads, "The criteria for choosing a lead generation agency."],
      [...ARTICLES.kpiProspection, "The metrics for managing prospecting."],
    ],
  },

  /* ------------------------------------------------------------ prospect database */
  "/en/services/b2b-prospect-database": {
    sections: [
      {
        title: "What a B2B prospect database is for",
        paragraphs: [
          "A prospect database is the list of companies and decision-makers you are going to contact. It is the raw material of any campaign: if the list is poorly targeted, incomplete or out of date, the best message in the world will not reach its reader. A database is therefore not measured by its size, but by the share of contacts who truly match your ideal customer and can actually be reached.",
          "It is different from your CRM database, which holds the history of your relationships: customers, former prospects, trade show contacts. The prospect database is used to reach companies you don't know yet, or to enrich and clean up what you already have.",
        ],
      },
      {
        title: "What makes a good database",
        paragraphs: [
          "Six criteria let you judge a database before launching a campaign. We check them before every delivery.",
        ],
        items: [
          {
            title: "Targeting",
            text: "Companies and roles match your ideal customer criteria: sector, size, area, role, and useful signals such as hiring or a funding round. Exclusions are applied: current customers, competitors, contacts who have already declined.",
          },
          {
            title: "Accuracy",
            text: "Names, roles and contact details are verified. An invalid address makes a message bounce and damages sender reputation; a wrong number wastes the caller's time.",
          },
          {
            title: "Completeness",
            text: "The fields agreed at scoping are filled in: company, sector, size, role, name and available business contact details. A missing field is flagged, not invented.",
          },
          {
            title: "Freshness",
            text: "Professionals change jobs and companies regularly: an old database loses its value. It should be re-verified before every major campaign.",
          },
          {
            title: "Uniqueness",
            text: "Each contact appears only once, including when they are also in your CRM. Duplicates mean contacting the same person twice, which annoys them and harms your image.",
          },
          {
            title: "Compliance",
            text: "The database must be usable for legitimate B2B prospecting: business data relevant to the target role, the origin of the data recorded, and the ability to handle objections.",
          },
        ],
      },
      {
        title: "Who owns the databases delivered",
        paragraphs: [
          "The databases delivered belong to the client.",
        ],
      },
      {
        title: "How we build your database",
        items: [
          {
            title: "1. Targeting",
            text: "Validation of your market, the target roles and the exclusions, based on what you know about your best customers.",
          },
          {
            title: "2. Collection and enrichment",
            text: "Building the database according to the agreed fields, with the origin of each piece of data recorded.",
          },
          {
            title: "3. Checks",
            text: "Verification, format normalization and removal of duplicates, including against your CRM.",
          },
          {
            title: "4. Delivery",
            text: [
              "Handover of the database in CSV or Excel, in a format defined with you for import into your CRM, along with activation recommendations suited to your use. The database then feeds your ",
              link(SERVICES.campagnes, "email and SMS campaigns"),
              " or your ",
              link(SERVICES.teleprospection, "telemarketing"),
              " calls.",
            ],
          },
        ],
      },
      {
        title: "Making good use of your database",
        paragraphs: [
          "A good database can be poorly used. A few rules help you avoid wasting its potential.",
        ],
        items: [
          {
            title: "Segment before contacting",
            text: "Split the database by role, sector or size to adapt the messages. A single message for the whole database is a generic message.",
          },
          {
            title: "Contact in waves",
            text: "Start with a sample, measure the replies and feedback, correct, then expand. This protects sender reputation and quickly reveals targeting flaws.",
          },
          {
            title: "Keep it up to date",
            text: "Record unsubscribes, objections, invalid addresses and job changes, so that you never contact again someone who has declined.",
          },
        ],
        closing: [
          [
            "Our article on the ",
            link(ARTICLES.fichierProspection, "B2B prospect database (in French)"),
            " goes deeper into these points.",
          ],
        ],
      },
      {
        title: "B2B databases and GDPR",
        paragraphs: [
          "In B2B, contacting a professional about their business is allowed, provided you inform them of where their data comes from and respect their right to object. A usable database is therefore one where you know where the data comes from, which is limited to what is useful for the target role and which lets you handle unsubscribe requests. For a specific case, consult your legal adviser or the resources of the CNIL (the French data protection authority).",
        ],
      },
    ],
    faqs: [
      [
        "How are contacts who must not be approached handled?",
        "Exclusions are defined at targeting: current customers, competitors, contacts who have already declined or asked not to be contacted again. They are applied before delivery and kept for the following campaigns.",
      ],
      [
        "How often should a database be updated?",
        "There is no single rule: professionals change jobs or companies regularly, so the older a database is, the less reliable it is. It should be re-verified before every major campaign.",
      ],
      [
        "What should a good brief contain?",
        "The ideal customer criteria (sector, size, area, role), the fields expected, the target volume, the exclusions and the delivery format. The more precise these elements are, the more usable the database.",
      ],
      [
        "How does it differ from a lead generation service?",
        [
          "The database provides the list of contacts to reach. Lead generation goes further: it contacts these people, qualifies the replies and passes on the interested leads to you. See ",
          link(SERVICES.generationLeads),
          ".",
        ],
      ],
    ],
    articles: [
      [...ARTICLES.fichierProspection, "How to build, enrich and use a reliable database."],
      [...ARTICLES.coldEmailing, "Activating a database effectively by email."],
    ],
  },

  /* ------------------------------------------------------------ qualification */
  "/en/services/b2b-lead-qualification": {
    sections: [
      {
        title: "Why qualify your leads",
        paragraphs: [
          "Not all leads are equal. A visitor who downloads a document, a webinar registrant, a trade show contact or a quote request do not express the same level of intent. Without sorting, your sales reps spend time on contacts who won't buy, while the ready leads wait.",
          "Qualification means contacting each lead, understanding their situation and deciding, against criteria written in advance, whether they deserve to be picked up by a sales rep now, later or not at all. It protects salespeople's time and improves the relationship between marketing and sales: both teams finally talk about the same leads.",
        ],
      },
      {
        title: "The qualification criteria",
        paragraphs: [
          "We build a written grid with you. It is most often based on the BANT method, adapted to your sale.",
        ],
        items: [
          {
            title: "Need",
            text: "What problem is the lead trying to solve, and in what context? A need described in their own words is worth more than a ticked box.",
          },
          {
            title: "Authority",
            text: "What is the person's role in the decision: decision-maker, influencer, user? Who else is involved?",
          },
          {
            title: "Budget",
            text: "Is there the capacity to fund the project, or a process to unlock it? It is not always a precise amount.",
          },
          {
            title: "Timeline",
            text: "When does the project need to move forward, and what sets the pace of the decision? A \"maybe someday\" project is handled differently from a project with a date.",
          },
          {
            title: "Criteria specific to your business",
            text: "Company size, sector, current tool, geographic area: anything that, for you, makes the difference between a good and a bad customer.",
          },
        ],
        closing: [
          "Each criterion gets a level (met, partial, missing), and together they give a score or a status that decides what happens next. This scoring must stay readable: your sales reps need to understand why a lead was classified that way.",
        ],
      },
      {
        title: "How a qualification unfolds",
        items: [
          {
            title: "1. Receiving the leads",
            text: "Import of leads from your CRM, your forms or a campaign, with the source and context of each contact.",
          },
          {
            title: "2. A fast first contact",
            text: "An interested lead cools down over time: the first call must happen quickly, based on what the contact did (download, request, registration).",
          },
          {
            title: "3. Calls and follow-ups",
            text: "Several attempts at different times, up to five depending on the offer chosen, with written follow-up messages when the contact cannot be reached.",
          },
          {
            title: "4. Qualification conversation",
            text: "Open questions about the situation, then a check of the criteria. Answers are recorded in the contact's own words.",
          },
          {
            title: "5. Status and handoff",
            text: "The lead gets a status, notes and a recommended next action, then it is passed on in your CRM to the relevant sales reps.",
          },
        ],
      },
      {
        title: "The possible statuses of a lead",
        paragraphs: [
          "At the end of qualification, each lead is placed in a clear category. They are defined with you, but the following are usually found.",
        ],
        items: [
          {
            title: "Qualified",
            text: "The criteria are met: the lead is ready to be picked up by a sales rep, with its notes.",
          },
          {
            title: "Call back later",
            text: "There is interest but the time is not right. A date to get back in touch is noted.",
          },
          {
            title: "Unreachable",
            text: "The lead did not answer after the planned attempts. It can be moved to a written follow-up.",
          },
          {
            title: "Not qualified",
            text: "No need, outside the target or no decision-making power. The reason is recorded, which helps correct targeting upstream.",
          },
          {
            title: "Objection",
            text: "The contact asks not to be approached again: the request is recorded and applied, and they are no longer followed up.",
          },
        ],
      },
      {
        title: "Getting the marketing-to-sales handoff right",
        paragraphs: [
          "Qualification is only worth something if your sales reps pick up the leads quickly and in good conditions. Three practices make the difference.",
        ],
        items: [
          {
            title: "Agree on a follow-up time",
            text: "Set together the maximum time between the handoff of a qualified lead and the first sales contact. Without this commitment, the quality of the upstream work is lost.",
          },
          {
            title: "Organize feedback from sales reps",
            text: "Tell us what became of the leads: converted, lost, and why. This feedback lets us adjust the qualification grid over time.",
          },
          {
            title: "Review the grid regularly",
            text: [
              "A grid is not set in stone: it evolves with your offer and your market. The useful metrics are described in ",
              link(ARTICLES.kpiProspection),
              ".",
            ],
          },
        ],
      },
      {
        title: "Measuring qualification",
        paragraphs: [
          "Track the share of leads actually reached, the share of those qualified, and above all what your sales reps do with them. A high qualification rate that leads to no sales points to a grid that is too loose; a very low rate rather points to a grid that is too strict or upstream targeting that needs reworking. The time between receiving the lead and the first contact is also measured: it is one of the simplest levers to improve.",
        ],
      },
    ],
    faqs: [
      [
        "What happens to a lead that is not qualified?",
        "It is not passed on to the sales reps. Depending on the agreed rules, it is set aside or kept for a later follow-up, and the reason it was not qualified is recorded to refine targeting.",
      ],
      [
        "Who defines the qualification grid?",
        "You and us, at scoping. The grid is written before the first call and adapted to your sale; it can then evolve based on feedback from your sales reps.",
      ],
      [
        "How does it differ from appointment setting?",
        [
          "Qualification sorts existing leads and passes them on to you with a status. Appointment setting goes as far as a conversation booked in your sales reps' calendars. See ",
          link(SERVICES.priseRdv),
          ".",
        ],
      ],
      [
        "Can you qualify leads from an event or a webinar?",
        "Yes. Event registrants, trade show visitors, inbound requests or a CRM database can be handled; the context of each contact is used to open the conversation.",
      ],
    ],
    articles: [
      [...ARTICLES.kpiProspection, "The metrics that tell you whether qualification is working."],
      [...ARTICLES.choisirAgenceLeads, "Choosing a lead generation provider."],
    ],
  },

  /* ---------------------------------------------------------------- campaigns */
  "/en/services/b2b-email-sms-campaigns": {
    sections: [
      {
        title: "A B2B campaign is not a mass send",
        paragraphs: [
          "A B2B email and SMS campaign is a sequence designed for a specific target: a segment, a goal, messages that follow on from each other, follow-ups and a stop as soon as the contact replies. Sending is only the visible part. What determines the result happens before (who receives what) and after (what to do with each reply).",
          [
            "A campaign relies on a quality database, described on the ",
            link(SERVICES.fichier),
            " page, and it leads to leads that are qualified or to ",
            link(SERVICES.teleprospection),
            " calls.",
          ],
        ],
      },
      {
        title: "Segmenting so that each message speaks to someone",
        paragraphs: [
          "An identical message for the whole database is an ignored message. Segmentation gives each group a message that speaks to its situation.",
        ],
        items: [
          {
            title: "By role",
            text: "A sales director, a finance director and an SME owner don't have the same concerns, and therefore not the same arguments.",
          },
          {
            title: "By sector and company size",
            text: "An example that resonates with an industrial company does not resonate with a services firm.",
          },
          {
            title: "By maturity",
            text: "A contact who has already talked with you does not receive the same message as a contact who is discovering you.",
          },
          {
            title: "By interaction history",
            text: "Those who have clicked, replied or opened several times are followed up differently from those who have not reacted.",
          },
        ],
      },
      {
        title: "Anatomy of a prospecting email",
        paragraphs: [
          [
            "An effective prospecting email is short, precise and honest. We go through examples in our article on ",
            link(ARTICLES.coldEmailing, "B2B cold emailing (in French)"),
            ". Here are the elements that matter.",
          ],
        ],
        items: [
          {
            title: "The subject line",
            text: "Clear, related to the recipient's role, with no hype or misleading wording.",
          },
          {
            title: "The first sentence",
            text: "It says why you are writing to this particular person. It decides whether the rest will be read.",
          },
          {
            title: "The body of the message",
            text: "A single problem, a way to address it, and a reason to believe you, based on facts you can show.",
          },
          {
            title: "The call to action",
            text: "A single, simple request: a question to answer, or a time slot to suggest.",
          },
          {
            title: "The signature and the unsubscribe link",
            text: "The sender is clearly identified and the way to stop receiving messages is visible and simple.",
          },
        ],
      },
      {
        title: "A typical sequence, and its rules",
        paragraphs: [
          "A typical sequence includes a first message, two or three follow-ups and a final closing message, spaced a few days apart. Each follow-up brings a new angle (an example, a question, a resource) instead of repeating the first message.",
          "Three rules apply to every sequence: it stops as soon as the contact replies, it stops if they ask not to be contacted again, and the pace stays reasonable. A follow-up sent to someone who has already replied damages trust more than it produces meetings.",
        ],
      },
      {
        title: "The role of SMS",
        paragraphs: [
          "SMS is an intrusive channel: it is reserved for reminders and confirmations, with contacts who have already talked with you and in line with their consent. It complements email, for example to remind someone of a meeting or follow up with a contact who has shown interest, but it does not open the relationship. Messages are short, sent at reasonable hours, and always offer a simple way to refuse further messages.",
        ],
      },
      {
        title: "Deliverability and sender reputation",
        paragraphs: [
          "A message that doesn't reach the inbox doesn't exist. Sender reputation is built and protected with a few precautions.",
        ],
        items: [
          {
            title: "Authenticate the sending domain",
            text: "Sender authentication protocols (SPF, DKIM, DMARC) prove that messages really come from you and reassure mailbox providers.",
          },
          {
            title: "Protect the main domain",
            text: "Many companies send their campaigns from a dedicated domain, close to their own, so as not to expose the domain used for their everyday communications.",
          },
          {
            title: "Ramp up gradually",
            text: "A gradual launch gives mailbox providers time to get to know the sender and reveals problems before they affect the whole database.",
          },
          {
            title: "Keep a clean list",
            text: "Removing invalid addresses, unsubscribed contacts and contacts who never react improves sender reputation.",
          },
          {
            title: "Take care of the content",
            text: "Few links, no heavy attachments, a simple and checked text: links are verified before sending.",
          },
        ],
      },
      {
        title: "Measuring what matters",
        paragraphs: [
          "The open rate has become unreliable, because many email tools load images automatically. Track useful replies, clicks, unsubscribes and spam reports instead, as well as the follow-up given by your sales reps. A campaign that produces many replies but no usable lead is corrected at the level of targeting or messaging; a campaign that produces few replies but good conversations is often on the right track.",
          [
            "Prospecting metrics are covered in detail in our article on ",
            link(ARTICLES.kpiProspection, "sales prospecting KPIs (in French)"),
            ".",
          ],
        ],
      },
      {
        title: "B2B emails and GDPR",
        paragraphs: [
          "In B2B, prospecting by email to a business address is allowed without prior consent, provided the message relates to the role of the person contacted, the sender is clearly identifiable and a simple way to object is offered in every send. Objection requests are taken into account immediately. The rules differ for SMS and for recipients who are not professionals: for a specific case, consult your legal adviser or the CNIL (the French data protection authority).",
        ],
      },
    ],
    faqs: [
      [
        "How many messages does a sequence include?",
        "Usually a first message, two or three follow-ups and a final closing message, spaced a few days apart. The length depends on the target and on how the first contacts react; the sequence stops as soon as a contact replies.",
      ],
      [
        "Do you need a dedicated sending domain?",
        "It is common practice to protect the reputation of the company's main domain. We recommend it when the volume or sensitivity of your email justifies it, and we discuss it at scoping.",
      ],
      [
        "Why do my emails end up in spam?",
        "The most frequent causes are an unauthenticated domain, a list containing invalid addresses, a sudden spike in volume, content overloaded with links or images, or spam reports from recipients. Domain authentication and a gradual launch address most of them.",
      ],
      [
        "Are campaigns tailored to each segment?",
        "Yes. Messages are written for each segment, with its challenges and the expected action, rather than a single message for the whole database.",
      ],
    ],
    articles: [
      [...ARTICLES.coldEmailing, "Building a campaign that gets useful replies."],
      [...ARTICLES.automatiserWorkflows, "Automating follow-ups without losing quality."],
    ],
  },
};
