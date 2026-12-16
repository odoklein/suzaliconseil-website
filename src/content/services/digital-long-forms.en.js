import { ARTICLES } from "../../lib/internal-links";

/*
 * English long-form content of the five digital pages (rendered by ServiceLongForm):
 * /en/services/digital, /digital-strategy, /websites-ecommerce, /branding,
 * /development-automation. Translation of digital-long-forms.js: same export names,
 * same shape, same claims. Service links point to the English pages; articles exist
 * in French only, so they keep their French URL and say "(in French)".
 */
const link = ([href, text], label) => ({ href, text: label ?? text });

const SERVICES = {
  commercial: ["/en/services/sales", "B2B sales prospecting"],
  generationLeads: ["/en/services/b2b-lead-generation", "B2B lead generation"],
  qualification: ["/en/services/b2b-lead-qualification", "B2B lead qualification"],
  campagnes: ["/en/services/b2b-email-sms-campaigns", "B2B email and SMS campaigns"],
  seoAcquisition: ["/en/services/digital/seo-acquisition", "B2B SEO and digital acquisition"],
  strategieDigitale: ["/en/services/digital/digital-strategy", "B2B digital marketing strategy"],
  sitesWeb: ["/en/services/digital/websites-ecommerce", "B2B websites and e-commerce"],
  branding: ["/en/services/digital/branding", "B2B branding and visual identity"],
  automatisation: ["/en/services/digital/development-automation", "Development and AI automation"],
  offres: ["/en/pricing", "Offers and pricing"],
};

// French-only articles: French URL (kept in sync with internal-links.js), English label.
const article = (key, title) => [ARTICLES[key][0], `${title} (in French)`];
const EN_ARTICLES = {
  outboundVsInbound: article("outboundVsInbound", "Outbound or inbound agency: when to choose which?"),
  kpiProspection: article("kpiProspection", "Sales prospecting KPIs: measuring and managing performance"),
  automatiserWorkflows: article("automatiserWorkflows", "5 strategies to automate your prospecting workflows"),
  outilsNumeriques: article("outilsNumeriques", "10 digital tools to boost sales performance"),
  prospectionPme: article("prospectionPme", "Sales prospecting for SMEs: the essential strategies"),
};

/* ------------------------------------------------------------------ digital hub */
export const DIGITAL_CONTENT = {
  sections: [
    {
      title: "What B2B digital marketing covers",
      paragraphs: [
        "B2B digital marketing brings together everything that helps a company be found, understood and chosen online by business buyers: its strategy, its website, its visibility in search engines and social networks, its brand image and the tools that connect all of this to its sales. It is not judged by how beautiful a website is or by the number of visits, but by its ability to generate requests your salespeople can work on.",
        "In B2B, volumes are low, cycles are long and decisions are collective. A digital project must therefore start from your sales reality: who buys, how they search, what reassures them, and what happens to requests once they are received.",
      ],
    },
    {
      title: "Which service for which need?",
      items: [
        {
          title: "You don't know where to start",
          text: [
            "An audit and a prioritized roadmap let you tackle the workstreams in the right order. See ",
            link(SERVICES.strategieDigitale, "digital marketing strategy"),
            ".",
          ],
        },
        {
          title: "Your website doesn't generate requests, or doesn't inspire trust",
          text: [
            "Building or redesigning a website designed to convert is covered on the page ",
            link(SERVICES.sitesWeb),
            ".",
          ],
        },
        {
          title: "You want to attract prospects who are already looking for a solution",
          text: [
            "Search engine optimization, targeted campaigns and content fall under ",
            link(SERVICES.seoAcquisition, "SEO and digital acquisition"),
            ".",
          ],
        },
        {
          title: "Your brand is hard to read or inconsistent",
          text: [
            "Positioning, visual identity and brand style guide are covered in ",
            link(SERVICES.branding),
            ".",
          ],
        },
        {
          title: "Your tools don't talk to each other and your teams re-enter the same data",
          text: [
            "Connections between tools, automations and custom development: see ",
            link(SERVICES.automatisation),
            ".",
          ],
        },
      ],
    },
    {
      title: "How these services fit together",
      paragraphs: [
        "The five services can be bought separately, but they follow on naturally from one another. Clear positioning makes a website more convincing. A website that converts makes acquisition more profitable. Well-connected automations ensure every request reaches the right salesperson, fast.",
        "The order depends on your situation. Running ad campaigns to a website that doesn't convert means paying for wasted visits: better to fix the website first. Rebuilding a website without knowing what your customers are looking for leads to a pretty storefront nobody finds. Deciding this is the role of the initial audit.",
        [
          "Digital also works hand in hand with prospecting: inbound acquisition on one side, outbound ",
          link(SERVICES.generationLeads, "lead generation"),
          " on the other. Our article ",
          link(EN_ARTICLES.outboundVsInbound),
          " explains how to combine them.",
        ],
      ],
    },
    {
      title: "Our four-stage method",
      items: [
        {
          title: "Scope",
          text: "We start from your goal, your constraints and what already exists: website, tools, content, teams, request history.",
        },
        {
          title: "Design",
          text: "Priorities become specific journeys, messages, tools and deliverables, approved with you before development.",
        },
        {
          title: "Deploy",
          text: "A first useful scope goes live quickly, which lets us measure what matters before expanding.",
        },
        {
          title: "Improve",
          text: "We track feedback and data to evolve the setup with you, at your teams' pace.",
        },
      ],
    },
    {
      title: "The most costly mistakes",
      items: [
        {
          title: "Redesigning the website before knowing what doesn't work",
          text: "A redesign without a diagnosis often reproduces the old website's flaws with a better design.",
        },
        {
          title: "Buying traffic to a website that doesn't convert",
          text: "Every paid visit to a page that doesn't make people want to get in touch is money wasted.",
        },
        {
          title: "Piling up tools without connecting them",
          text: "Tools that don't talk to each other force your teams to re-enter data, with errors and lost time as a result.",
        },
        {
          title: "Measuring indicators unrelated to sales",
          text: "Visits, impressions and followers look good in reports. Only qualified requests and what becomes of them tell you whether the investment serves the business.",
        },
        {
          title: "Publishing content with no search intent",
          text: "An article that answers no specific question from your customers has almost no chance of being found.",
        },
        {
          title: "Not listening to your salespeople",
          text: "They are the ones who know whether requests are good. A digital setup cut off from their feedback aims at the wrong target without knowing it.",
        },
      ],
    },
    {
      title: "What we expect from you",
      paragraphs: [
        "A digital project succeeds when the company gets involved. In practice: a point of contact who knows your customers and can make decisions, access to your tools and starting data, content and feedback within reasonable timeframes, and your salespeople to say whether the requests received are of good quality. Without that feedback, a digital setup optimizes figures that say nothing about sales.",
      ],
    },
  ],

  faqTitle: "B2B digital agency: your questions",
  faqs: [
    [
      "Where should a digital project start?",
      "With an assessment of the current situation: website, rankings, campaigns, tools and above all what happens to the requests received. It shows whether the first workstream is the website, acquisition, the brand or the tools.",
    ],
    [
      "Should I rebuild my website before doing SEO or advertising?",
      "Not necessarily. If the website is sound, fixes are enough. If it converts poorly or loads slowly, it is better to deal with it before buying traffic.",
    ],
    [
      "What is the difference between a digital agency and a prospecting agency?",
      [
        "A digital agency works on what attracts and convinces online (website, visibility, brand, tools). A prospecting agency reaches out to specific decision-makers by email, LinkedIn and phone. We offer both: see ",
        link(SERVICES.commercial, "B2B sales prospecting"),
        ".",
      ],
    ],
    [
      "Where can I find pricing?",
      [
        "Each offer shows its price and billing method on the page ",
        link(SERVICES.offres, "Offers and pricing"),
        ".",
      ],
    ],
  ],
  related: {
    articles: [
      [...EN_ARTICLES.outilsNumeriques, "The tools that support sales performance."],
      [...EN_ARTICLES.outboundVsInbound, "Inbound, outbound: how to choose and combine them."],
      [...EN_ARTICLES.automatiserWorkflows, "Automating without losing the quality of conversations."],
    ],
  },
};

/* ------------------------------------------------------------ digital strategy */
export const STRATEGIE_DIGITALE_CONTENT = {
  sections: [
    {
      title: "What a B2B digital marketing strategy is",
      paragraphs: [
        "A digital marketing strategy sets out what you want to achieve online, with whom, with what resources and in what order. It is neither a publishing calendar nor an advertising budget: it connects your sales goals to the actions that contribute to them, and rules out those that don't.",
        "In B2B, a good strategy answers four questions. Who are the buyers, and how do they search? What convinces them? Which levers (search engine optimization, advertising, content, relationships) best suit our market and our resources? And how will we know it is working?",
      ],
    },
    {
      title: "What a digital audit looks like",
      paragraphs: [
        "The audit is the starting point: it establishes what exists, what works and what holds you back. We approach it from six angles.",
      ],
      items: [
        {
          title: "The website: technical aspects and journeys",
          text: "Speed, structure, markup, mobile readability, clarity of the message and of the paths to contact.",
        },
        {
          title: "Visibility: search engine optimization and campaigns",
          text: "Rankings on the queries that matter, pages that capture demand, ongoing campaigns and how consistent they are with the website.",
        },
        {
          title: "Conversion",
          text: "Forms, landing pages, appointment booking: where visitors drop off and why.",
        },
        {
          title: "Data and measurement",
          text: "What is measured, what isn't, and whether the measurement is reliable. A request must be traceable all the way to the CRM.",
        },
        {
          title: "Positioning and competition",
          text: "What your competitors say, what genuinely sets you apart, and whether your message is understood within a few seconds.",
        },
        {
          title: "Tools and organization",
          text: "The tools in place, the repetitive tasks, and how marketing and sales hand requests over to each other.",
        },
      ],
    },
    {
      title: "From audit to roadmap",
      paragraphs: [
        "An audit that doesn't lead to decisions is just one more report. The roadmap ranks actions by two criteria: the expected effect on your goals and the effort required. It distinguishes quick wins, achievable fast and without major investment, from long-term workstreams that require time and budget.",
        "Each action gets an owner, a timeline and a success indicator. The budget is split by workstream, so you know what each decision costs and what it should deliver. The roadmap is a working document: it is revised as results come in.",
      ],
    },
    {
      title: "Choosing your goals and indicators",
      paragraphs: [
        "Start from the sales goal and work back to the indicators, not the other way round. If the goal is to get more qualified quote requests, track the number of requests your salespeople consider qualified, their acquisition cost and their conversion rate. Avoid flattering indicators that say nothing about sales: visits, impressions, followers.",
        [
          "The same principles apply to prospecting: see our article on ",
          link(EN_ARTICLES.kpiProspection, "sales prospecting KPIs (in French)"),
          ".",
        ],
      ],
    },
    {
      title: "Aligning marketing and sales",
      paragraphs: [
        "Most digital setups fail where marketing and sales meet: marketing hands over requests that salespeople consider weak, and nobody settles the matter. Alignment comes down to three decisions: a written definition of a qualified request, an agreed response time, and regular feedback from salespeople on the quality of what they receive.",
        [
          "When request quality is an issue, ",
          link(SERVICES.qualification, "qualification"),
          " or ",
          link(SERVICES.generationLeads, "lead generation"),
          " work can complement the digital setup.",
        ],
      ],
    },
    {
      title: "When to bring in outside support",
      items: [
        {
          title: "You don't have a digital manager",
          text: "Outsourced digital leadership brings an overall vision without the cost of a full-time hire.",
        },
        {
          title: "You have several providers with no shared direction",
          text: "Web agency, advertising agency, freelance content writer: their actions benefit from following shared goals and reinforcing one another.",
        },
        {
          title: "Your results are stalling and you don't know why",
          text: "An outside look at the data and the journey often reveals obstacles that habit has made invisible.",
        },
        {
          title: "You are preparing a redesign or a launch",
          text: "It is better to decide on priorities before committing a development or campaign budget.",
        },
      ],
    },
  ],

  faqTitle: "Digital strategy: your questions",
  faqs: [
    [
      "What does the roadmap you deliver contain?",
      "A list of actions ranked by expected effect and effort, with an owner, a timeline, a success indicator and a budget per workstream. It distinguishes quick wins from long-term workstreams.",
    ],
    [
      "Is the diagnostic free?",
      "Yes, an initial diagnostic is free before any commitment. It shows the main priorities; an in-depth audit is the subject of a separate proposal.",
    ],
    [
      "Do I need an advertising budget to get started?",
      [
        "No. Many gains come from the website, content and tools, before any campaign spending. The topic is covered in detail on the page ",
        link(SERVICES.seoAcquisition),
        ".",
      ],
    ],
    [
      "How does digital strategy differ from sales prospecting?",
      [
        "Digital strategy covers what attracts and convinces online. Prospecting reaches out to specific decision-makers. The two are prepared together: see ",
        link(SERVICES.commercial),
        ".",
      ],
    ],
  ],
  related: {
    services: [
      [...SERVICES.seoAcquisition, "Implement the acquisition part of the roadmap."],
      [...SERVICES.sitesWeb, "Build or redesign a website designed to convert."],
      [...SERVICES.automatisation, "Connect tools and automate repetitive tasks."],
    ],
    articles: [
      [...EN_ARTICLES.outilsNumeriques, "The digital tools that support sales performance."],
      [...EN_ARTICLES.kpiProspection, "Choosing indicators that serve sales."],
    ],
  },
};

/* ------------------------------------------------------------- websites / e-commerce */
export const SITES_WEB_CONTENT = {
  sections: [
    {
      title: "A B2B website is first and foremost there to convince and convert",
      paragraphs: [
        "For a business buyer, the website is often the first contact with your company, and sometimes the only one before they decide to write to you or move on to a competitor. It must answer three questions within a few seconds: what do you do, for whom, and why should they trust you? Then offer an obvious path to getting in touch.",
        "A high-performing B2B website is therefore not the one that impresses the most, but the one that makes the decision easy: a clear message, pages organized around what your customers are looking for, credible proof and simple steps.",
      ],
    },
    {
      title: "What makes a good B2B website",
      items: [
        {
          title: "A clear message at the top of the page",
          text: "What you sell, to whom, with what benefit, said without jargon. If a visitor doesn't understand it within a few seconds, they leave.",
        },
        {
          title: "One page per intent",
          text: "Each service or topic has its own page, which answers a specific search. This structure helps visitors and search engines alike.",
        },
        {
          title: "Verifiable proof",
          text: "Real customer cases, a described method, a legal notice and clear contact details. A promise without proof carries little weight; invented proof is costly.",
        },
        {
          title: "Simple steps",
          text: "Short forms, direct appointment booking, a visible phone number. Every extra field loses requests.",
        },
        {
          title: "Speed and accessibility",
          text: "A fast website, readable on mobile and usable by everyone, converts better and ranks better. Google's performance indicators (Core Web Vitals) are worked on from the mockup stage.",
        },
        {
          title: "Measurement connected to your sales",
          text: "Tracking of forms, calls and appointment bookings, linked to their source, so you know which pages generate requests.",
        },
      ],
    },
    {
      title: "Showcase website, e-commerce or application: which project?",
      items: [
        {
          title: "The showcase website",
          text: "It presents your offer, your references and your approach, and generates contact requests. It is the most common project in B2B services.",
        },
        {
          title: "The B2B e-commerce website",
          text: "It handles orders, with its own specific features: customer-specific pricing, quotes, recurring purchases, deferred payment, inventory management. It makes sense when your customers regularly order catalog products.",
        },
        {
          title: "The web application",
          text: "A customer portal, a business tool or a platform that doesn't exist as an off-the-shelf product. It falls under our custom development offer.",
        },
        {
          title: "Redesigning an existing website",
          text: "Modernizing the design or the technology without losing the search rankings already earned, which requires particular care, described below.",
        },
      ],
    },
    {
      title: "Redesigning a website without losing its search rankings",
      paragraphs: [
        "A poorly prepared redesign can wipe out years of search engine rankings. A few precautions help avoid this.",
      ],
      items: [
        {
          title: "Map what exists",
          text: "List the pages that receive visits and requests, and the queries they rank for.",
        },
        {
          title: "Keep or redirect every URL",
          text: [
            "Every old URL that changes gets a permanent redirect to the new one. No useful page should disappear without a replacement. The tracking principles are close to those of ",
            link(SERVICES.seoAcquisition, "acquisition and search engine optimization"),
            ".",
          ],
        },
        {
          title: "Carry over content and tags",
          text: "Titles, descriptions, heading structure and copy that work are carried over, then improved, rather than rewritten from scratch.",
        },
        {
          title: "Test before going live, monitor afterwards",
          text: "Checking redirects, speed and indexing before launch, then tracking rankings and errors in the weeks that follow.",
        },
      ],
    },
    {
      title: "The stages of a website project",
      items: [
        {
          title: "1. UX workshop and mockups",
          text: "Definition of user journeys and mockups, approved with you before development.",
        },
        {
          title: "2. Development",
          text: "Responsive build and implementation of features, on a maintainable technical foundation.",
        },
        {
          title: "3. Testing and optimization",
          text: "Testing on different devices, optimization of speed and technical SEO, fixing defects.",
        },
        {
          title: "4. Go-live",
          text: "Launch of the website and support during the launch.",
        },
      ],
    },
    {
      title: "What we expect from you",
      paragraphs: [
        "Content (copy, visuals, references) is what most often delays a website. Planning ahead for a person who provides and approves it, and gathering access early on (domain name, hosting, measurement tools), saves weeks.",
      ],
    },
  ],

  faqTitle: "Building a website: your questions",
  faqs: [
    [
      "How long does it take to build a website?",
      "It depends on the scope (number of pages, features, e-commerce) and on how quickly you give feedback on the mockups and content. We announce a precise timeline after the scoping workshop, never before.",
    ],
    [
      "What happens to my search rankings during a redesign?",
      "A well-prepared redesign aims to preserve them: mapping the pages that matter, redirecting every changed URL, carrying over content and tags, testing before going live and monitoring afterwards.",
    ],
    [
      "What is specific about a B2B e-commerce website?",
      "Customer-specific pricing, quotes, recurring orders, deferred payment, customer-specific delivery rules. They influence the choice of technical solution from the start.",
    ],
  ],
  related: {
    services: [
      [...SERVICES.seoAcquisition, "Bring in the visitors who are already looking for your offer."],
      [...SERVICES.strategieDigitale, "Set priorities before committing a budget."],
      [...SERVICES.branding, "A consistent identity on the website and across all materials."],
      [...SERVICES.automatisation, "Connect the website to your CRM and your tools."],
    ],
    articles: [
      [...EN_ARTICLES.outilsNumeriques, "The digital tools that serve sales performance."],
      [...EN_ARTICLES.outboundVsInbound, "Inbound or outbound: where the website fits in."],
    ],
  },
};

/* ----------------------------------------------------------------- branding */
export const BRANDING_CONTENT = {
  sections: [
    {
      title: "What a B2B brand identity is",
      paragraphs: [
        "A B2B brand is not just a logo. It is everything that lets a business buyer understand who you are, what sets you apart and why they should trust you: a positioning, a way of speaking, a visual identity and consistency between all these elements on every medium.",
        "In a B2B purchase, where the risk weighs on the person who chooses, a clear and consistent brand reassures. It does not replace the quality of the offer, but it prevents a good offer from being poorly perceived because its presentation is confusing or inconsistent.",
      ],
    },
    {
      title: "The brand platform before the logo",
      paragraphs: [
        "We rarely start with the drawing. Before any graphic work, a brand platform sets the strategic foundation: who you are talking to, why you exist, what you promise, what sets you apart and in what tone you express yourself.",
      ],
      items: [
        {
          title: "Mission and vision",
          text: "What the company does for its customers and the direction it sets for itself.",
        },
        {
          title: "Values",
          text: "A few principles that are genuinely applied, which guide choices and show in actions rather than in words.",
        },
        {
          title: "Promise and target",
          text: "What you offer, to which type of buyer, and the difference you make compared with the alternatives.",
        },
        {
          title: "Tone of voice",
          text: "The way you express yourself in writing and speaking: understated, educational, direct. It guides content and prospecting messages.",
        },
      ],
    },
    {
      title: "What brand work produces",
      paragraphs: [
        "The work results in a brand style guide, which keeps the brand consistent even when several people create materials, and in prospecting materials aligned with that guide. The exact content is defined with you at the start, according to your needs.",
      ],
    },
    {
      title: "When should you rethink your brand?",
      paragraphs: [
        "A brand identity doesn't need to change often: its consistency is part of its value. A few situations do, however, justify taking a look at it.",
      ],
      items: [
        {
          title: "Your business has evolved",
          text: "The company now offers something else, or targets other customers, than what its image suggests.",
        },
        {
          title: "You are changing size or market",
          text: "Moving from a local customer base to larger accounts, or to new countries, requires an image that lives up to these buyers' expectations.",
        },
        {
          title: "Your materials no longer look alike",
          text: "Over the years and across providers, the website, presentations and documents have drifted apart: the whole looks inconsistent.",
        },
        {
          title: "You are merging with or moving closer to another company",
          text: "An operation of this kind is an opportunity to clarify what the new entity stands for.",
        },
        {
          title: "Your brand is hard to tell apart",
          text: "If your customers confuse you with a competitor, or don't remember your name, positioning work can prevent it.",
        },
      ],
    },
    {
      title: "Brand and acquisition: one and the same topic",
      paragraphs: [
        [
          "A consistent identity makes everything else more effective. The website, prospecting emails, sales presentations and posts recognize one another, which strengthens the trust of a contact who comes across you several times. This consistency work carries through to ",
          link(SERVICES.sitesWeb, "building the website"),
          " and to ",
          link(SERVICES.campagnes, "prospecting campaigns"),
          ".",
        ],
      ],
    },
    {
      title: "Our approach",
      items: [
        {
          title: "1. Assessment",
          text: "Analysis of your current image, your materials and how your competitors present themselves, to identify what truly sets you apart.",
        },
        {
          title: "2. Positioning workshop",
          text: "Working with you on the brand platform, based on what your customers and your teams say.",
        },
        {
          title: "3. Creative directions",
          text: "Presentation of reasoned directions, with their rationale, so you decide on criteria and not just on taste.",
        },
        {
          title: "4. Refinement and delivery",
          text: "Fine-tuning of the chosen direction, then delivery of the brand style guide and its usage rules.",
        },
        {
          title: "5. Roll-out",
          text: "Help applying the new identity to your priority materials, so that the change is visible and consistent.",
        },
      ],
    },
    {
      title: "Mistakes to avoid",
      items: [
        {
          title: "Starting with the logo",
          text: "Without clear positioning, a logo has nothing to express and gets chosen on personal taste.",
        },
        {
          title: "Copying the industry's codes",
          text: "Blending into the crowd is rarely an advantage when the buyer compares several suppliers.",
        },
        {
          title: "Multiplying colors and styles",
          text: "A simple, strict identity is easier to remember and reproduce than a rich but loose one.",
        },
        {
          title: "Not documenting",
          text: "Without written rules, consistency is lost as soon as several people or providers create materials.",
        },
      ],
    },
  ],

  faqTitle: "B2B branding: your questions",
  faqs: [
    [
      "Do I need a brand platform just to change my logo?",
      "It isn't mandatory, but it is recommended: a logo that isn't based on clear positioning gets chosen on taste and ages badly. A short brand platform is often enough.",
    ],
    [
      "Can I keep my current logo?",
      "Yes. An audit of what exists shows whether the logo deserves to be kept and modernized, or whether it should be replaced. Keeping what works is a legitimate decision.",
    ],
    [
      "What will I receive at the end of the engagement?",
      "A brand style guide and prospecting materials consistent with it. The details are agreed with you at the start.",
    ],
    [
      "How does branding fit with the website?",
      [
        "The identity is designed to work on screen as well as on paper, and serves as the basis for building the website. See the page ",
        link(SERVICES.sitesWeb),
        ".",
      ],
    ],
    [
      "Where can I find pricing?",
      [
        "Each offer shows its price and billing method on the page ",
        link(SERVICES.offres, "Offers and pricing"),
        ".",
      ],
    ],
  ],
  related: {
    services: [
      [...SERVICES.sitesWeb, "A website that applies your identity and converts."],
      [...SERVICES.strategieDigitale, "Place the brand within an overall strategy."],
      [...SERVICES.seoAcquisition, "Make your brand known to buyers who are searching."],
    ],
    articles: [
      [...EN_ARTICLES.outilsNumeriques, "The tools that support image and performance."],
      [...EN_ARTICLES.prospectionPme, "A consistent image in an SME's prospecting."],
    ],
  },
};

/* ---------------------------------------------------- development and automation */
export const AUTOMATISATION_CONTENT = {
  sections: [
    {
      title: "Automate, but what for?",
      paragraphs: [
        "Automating means handing over to a tool the tasks that are repetitive, predictable and require no judgment: copying data from one piece of software to another, sending a reminder, producing a report, routing a request to the right person. The goal is not to eliminate human work, but to refocus it on what requires judgment and relationships.",
        "Good automation saves time, reduces data entry errors and speeds up responses. Bad automation automates an already confused process and makes errors happen faster. That is why the first step is always to understand the process as it really works.",
      ],
    },
    {
      title: "The automations that help most in B2B",
      items: [
        {
          title: "Capturing and routing requests",
          text: "A form, a call or an email automatically creates a record in the CRM, with its source, and alerts the right salesperson.",
        },
        {
          title: "Following up at the right time",
          text: "Follow-up reminders, follow-ups after a quote, confirmation messages: the tool doesn't forget, and stops when the contact replies.",
        },
        {
          title: "Enriching and updating records",
          text: "Automatically completing company information and flagging contacts whose data seems out of date.",
        },
        {
          title: "Producing reports",
          text: "A dashboard fed by your tools avoids manual compilation and gives an up-to-date picture of activity.",
        },
        {
          title: "Streamlining invoicing and new customer onboarding",
          text: "From signed quote to invoice and account opening, connecting the steps avoids re-entering data and forgetting things.",
        },
        {
          title: "Sorting incoming requests",
          text: "Classifying messages by type and urgency so that teams deal with what matters first.",
        },
      ],
    },
    {
      title: "Generative artificial intelligence: where it helps, where caution is needed",
      paragraphs: [
        "Language models can summarize a document, write a first draft, classify messages or assist a customer service team. They save time on these tasks, provided they are properly supervised.",
        "Two precautions are essential. The output can contain errors: a human review remains necessary whenever it commits the company. And AI must serve a specific, measurable use, not be added for its own sake.",
      ],
    },
    {
      title: "Custom development or an off-the-shelf tool?",
      paragraphs: [
        "An existing tool is generally quicker to set up and less expensive at the outset. Custom development makes sense when your process is specific, when off-the-shelf tools can't be connected together satisfactorily, or when their subscriptions and limitations cost more than building a tailored solution.",
        "The right choice comes from comparing three things: fit with the actual process, cost over time (subscriptions, maintenance, changes) and dependence on a supplier. We almost always start by looking at what existing tools can do before proposing development.",
      ],
    },
    {
      title: "Which processes lend themselves to automation?",
      paragraphs: [
        "Not every process deserves to be automated. Four signs indicate that a process is a good candidate.",
      ],
      items: [
        {
          title: "It is repetitive",
          text: "The same sequence of actions is repeated for every request, every customer or every week. The higher the frequency, the more the time saved adds up.",
        },
        {
          title: "It follows clear rules",
          text: "The cases and exceptions can be written down. If the decision depends each time on a person's judgment, the tool will help prepare the work rather than do it.",
        },
        {
          title: "It moves from one tool to another",
          text: "Copying information from one piece of software to another is a source of delays and errors. Connecting the two removes this step.",
        },
        {
          title: "It is already well understood",
          text: "Automating a poorly defined process locks in its flaws. It is better to clarify it first, then equip it.",
        },
      ],
    },
    {
      title: "Our approach to a project",
      items: [
        {
          title: "1. Map the process",
          text: "Who does what, with which tools, where time is lost, where errors arise. This mapping decides the priorities.",
        },
        {
          title: "2. Choose a pilot case",
          text: "A limited, useful and measurable scope, to prove the value before expanding.",
        },
        {
          title: "3. Prototype and test",
          text: "A first version is tried out with your teams on real cases, then corrected.",
        },
        {
          title: "4. Deploy and document",
          text: "Commissioning of the solution, so that it remains maintainable and understandable.",
        },
        {
          title: "5. Measure and evolve",
          text: "Time saved, errors avoided, adoption by teams: whatever has no effect is adjusted or stopped.",
        },
      ],
    },
    {
      title: "Data and compliance",
      paragraphs: [
        [
          "An automation often handles customer and prospect data: its processing falls under the GDPR and is decided at the scoping stage, on a case-by-case basis. Our article on ",
          link(EN_ARTICLES.automatiserWorkflows, "prospecting workflows (in French)"),
          " illustrates these principles in the case of prospecting.",
        ],
      ],
    },
  ],

  faqTitle: "Automation and development: your questions",
  faqs: [
    [
      "Which task should I start with?",
      "With a frequent, simple and well-defined task whose gain is easy to measure: for example, routing incoming requests to the CRM, or a weekly report compiled by hand. A quick first success gives the confidence to expand.",
    ],
    [
      "Will AI replace my teams?",
      "AI is there to assist, not to replace: it prepares, sorts and summarizes, while your teams decide and keep the relationship. Tasks that commit the company keep a human validation.",
    ],
    [
      "Can you connect our current tools?",
      "Yes, it's a common case: CRM, invoicing, payment and emailing tools can be connected to one another through connectors or application programming interfaces (APIs).",
    ],
  ],
  related: {
    services: [
      [...SERVICES.strategieDigitale, "Prioritize workstreams before automating."],
      [...SERVICES.sitesWeb, "Connect the website to your CRM and your tools."],
      [...SERVICES.campagnes, "Automate email sequences and follow-ups."],
    ],
    articles: [
      [...EN_ARTICLES.automatiserWorkflows, "Five approaches to automating prospecting."],
      [...EN_ARTICLES.outilsNumeriques, "The digital tools to know."],
    ],
  },
};
