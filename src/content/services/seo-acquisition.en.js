import { ARTICLES } from "../../lib/internal-links";

/*
 * English long-form content of /en/services/digital/seo-acquisition (rendered by
 * ServiceLongForm). Translation of seo-acquisition.js: same export name, same shape,
 * same claims. Service links point to the English pages; articles exist in French
 * only, so they keep their French URL and say "(in French)".
 */
const link = ([href, text], label) => ({ href, text: label ?? text });

const SERVICES = {
  generationLeads: ["/en/services/b2b-lead-generation", "B2B lead generation"],
  outbound: ["/en/services/b2b-outbound-marketing", "B2B outbound marketing"],
  marketingExternalise: ["/en/services/outsourced-b2b-marketing", "Outsourced B2B marketing"],
  strategieDigitale: ["/en/services/digital/digital-strategy", "B2B digital marketing strategy"],
  sitesWeb: ["/en/services/digital/websites-ecommerce", "B2B websites and e-commerce"],
  automatisation: ["/en/services/digital/development-automation", "Development and AI automation"],
};

// French-only articles: French URL (kept in sync with internal-links.js), English label.
const article = (key, title) => [ARTICLES[key][0], `${title} (in French)`];
const EN_ARTICLES = {
  outboundVsInbound: article("outboundVsInbound", "Outbound or inbound agency: when to choose which?"),
  kpiProspection: article("kpiProspection", "Sales prospecting KPIs: measuring and managing performance"),
  outilsNumeriques: article("outilsNumeriques", "10 digital tools to boost sales performance"),
};

export const SEO_ACQUISITION_CONTENT = {
  sections: [
    {
      title: "Digital acquisition, applied to B2B",
      paragraphs: [
        "Digital acquisition covers everything that brings qualified visitors to your website and then turns them into contact requests: search engine optimization, advertising on search engines and social networks, content, page optimization. It differs from outbound prospecting, where you are the one contacting decision-makers. Here, people who are already looking for a solution find you.",
        "In B2B, three particularities change the way it is managed. Volumes are low: a few qualified requests are often worth more than thousands of visits. The decision cycle is long and involves several people. And the quality of a lead isn't judged in the advertising tool: it is judged in your CRM, once your salespeople have handled it. That is why we measure acquisition on qualified requests, not on traffic.",
        [
          "Inbound acquisition and outbound prospecting complement each other. Our article ",
          link(EN_ARTICLES.outboundVsInbound),
          " explains when to favor one or the other, and how to combine them.",
        ],
      ],
    },
    {
      title: "The six levers, and how we combine them",
      paragraphs: [
        "A single lever on its own rarely delivers lasting results. We choose and sequence them according to your market, the maturity of your website and the time you have.",
      ],
      items: [
        {
          title: "Technical and semantic SEO",
          text: "Auditing the website (speed, structure, internal linking, markup) and working on the queries your customers actually type. It is the slowest lever to produce effects, but one of the most lasting: a well-ranked page keeps bringing in requests without any cost per click.",
        },
        {
          title: "Google Ads, to be visible right away",
          text: "Search engine campaigns put your offer in front of people who are looking for exactly what you sell. They provide fast data: which queries convert, which messages work. These insights then feed search engine optimization.",
        },
        {
          title: "Advertising on LinkedIn and Meta",
          text: "Useful for reaching a precise target by job function, industry or company size, and for retargeting visitors who haven't yet got in touch. It is best suited to offers with a well-defined target.",
        },
        {
          title: "Editorial content",
          text: [
            "Articles, guides and case studies answer the questions your future customers ask themselves before buying. This is what we do on this website with the pages on ",
            link(SERVICES.generationLeads),
            " and our articles. Each piece of content targets a specific search, without duplicating another.",
          ],
        },
        {
          title: "Website authority and online reputation",
          text: "Links from credible websites, obtained through partnerships and useful publications, strengthen the trust search engines place in your website. We rule out practices aimed at deceiving search engines, as they expose the website to penalties.",
        },
        {
          title: "Conversion optimization and data analysis",
          text: "Measuring journeys (forms, landing pages, calls) and fixing what gets in the way. Improving the conversion rate makes every visitor more profitable, whatever the source.",
        },
      ],
    },
    {
      title: "SEO or Google Ads: where to start?",
      paragraphs: [
        "The question comes up almost every time, and the answer depends on your urgency and your market. Search engine optimization takes time before it delivers, but it lasts. Advertising produces visits as soon as it goes live, and stops when the budget stops.",
        "In most B2B cases, the safest approach combines the two in this order: a sound technical foundation, campaigns targeted at a small number of high-intent queries to get requests and data quickly, then an editorial and SEO effort on the queries that have proven their value. If your market is highly competitive on advertising keywords, the effort can shift to more specific, less contested queries.",
      ],
    },
    {
      title: "Our four-stage method",
      items: [
        {
          title: "1. Audit and goals",
          text: "We analyze your website, your current rankings, your campaigns and your conversion data. Together we set a goal expressed in qualified requests, not in visits, and we define what a qualified request means in your company.",
        },
        {
          title: "2. Prioritized plan",
          text: "We rank actions by expected effect and effort: technical fixes, pages to create or rewrite, campaigns to launch, tracking to set up. You know what will be done first, and why.",
        },
        {
          title: "3. Implementation",
          text: "Fixes, content and campaigns are delivered in stages, each stage being measured before the next.",
        },
        {
          title: "4. Regular steering",
          text: "A regular review presents the tracked rankings, the requests received, their quality as seen by your salespeople and the adjustments decided. What you learn from your campaigns feeds the content, and vice versa.",
        },
      ],
    },
    {
      title: "What we measure",
      paragraphs: [
        "We don't sell clicks: we track what comes before revenue. Three measures come back at every steering review.",
      ],
      items: [
        {
          title: "Rankings on your strategic queries",
          text: "A short list of queries that matter for your business, tracked over time, rather than an overall ranking that means nothing.",
        },
        {
          title: "Cost per lead on paid campaigns",
          text: "The budget spent divided by the number of requests received, then by the number of requests your salespeople consider qualified. The second measure is the only one that really counts.",
        },
        {
          title: "Inbound requests and what becomes of them",
          text: [
            "Forms, calls and appointment bookings, matched with what they became in your CRM. The principles of this tracking are described in our article ",
            link(EN_ARTICLES.kpiProspection),
            ".",
          ],
        },
      ],
    },
    {
      title: "How to choose a digital acquisition specialist",
      paragraphs: [
        "Whether you are looking for an agency or an independent expert, a few criteria help you tell a serious partner apart, whoever they are.",
      ],
      items: [
        {
          title: "They know B2B and its long cycles",
          text: "Ask them how they handle low volumes and collective decisions. A method designed for the consumer market applies poorly.",
        },
        {
          title: "They start with an audit, not a standard proposal",
          text: "The first weeks are used to understand your market, your website and your data before proposing actions.",
        },
        {
          title: "They set goals in qualified requests",
          text: "A goal in visits or impressions says nothing about sales activity. Be wary of promises of quantified results made without knowledge of your market.",
        },
        {
          title: "They give you access to your data",
          text: "You should remain the owner of your advertising accounts and your measurement tools, and be able to read the reports without an intermediary.",
        },
        {
          title: "They know how to work with your salespeople",
          text: "Acquisition is only valuable if requests are handled. A good partner gathers feedback from salespeople to adjust targeting.",
        },
      ],
    },
  ],

  faqTitle: "B2B digital acquisition: your questions",
  faqs: [
    [
      "SEO or Google Ads: which should I choose in B2B?",
      "It depends on your urgency and your market. Advertising brings in requests quickly but stops with the budget; search engine optimization is slower but lasting. In most cases, we start with a sound technical foundation, then a targeted campaign that provides data, then SEO work on what has proven itself.",
    ],
    [
      "How long does search engine optimization take to deliver results?",
      "There is no guaranteed timeframe: it depends on the state of the website, the competition on your queries and the publishing pace. You should expect several months before seeing a clear effect on requests. Be wary of any provider who promises a precise date for the first page.",
    ],
    [
      "What advertising budget should I plan for?",
      "It is defined based on the value of a customer to you and the number of requests you want to receive, not the other way round. We recommend starting with a limited test budget on a few queries, measuring the cost per qualified request, then adjusting.",
    ],
    [
      "Should I rebuild my website before starting?",
      [
        "Not necessarily. The audit shows whether fixes are enough or whether a redesign is justified. If it is, it falls under our offer ",
        link(SERVICES.sitesWeb),
        ".",
      ],
    ],
    [
      "What is the difference between digital acquisition and outbound prospecting?",
      [
        "Acquisition attracts visitors who are already looking for a solution (search engine optimization, advertising, content). Outbound prospecting reaches out to targeted decision-makers by email, LinkedIn or phone. They can be combined: see ",
        link(SERVICES.outbound),
        ".",
      ],
    ],
    [
      "How do you measure the quality of the requests received?",
      "With your salespeople. We match each request with what became of it in your CRM (handled, qualified, turned into an opportunity) and we adjust targeting and messages accordingly.",
    ],
  ],

  related: {
    services: [
      [...SERVICES.strategieDigitale, "An audit and a roadmap before choosing your levers."],
      [...SERVICES.sitesWeb, "A fast website designed to turn visits into requests."],
      [...SERVICES.generationLeads, "Multichannel prospecting, alongside inbound acquisition."],
      [...SERVICES.automatisation, "Connect your forms, your CRM and your follow-ups."],
      [...SERVICES.marketingExternalise, "Hand over SEO, along with outbound and content, to a dedicated team."],
    ],
    articles: [
      [...EN_ARTICLES.outboundVsInbound, "When to favor inbound, outbound, or both."],
      [...EN_ARTICLES.kpiProspection, "The useful indicators for judging what works."],
      [...EN_ARTICLES.outilsNumeriques, "The tools that support sales performance."],
    ],
  },
};
