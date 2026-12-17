import { ARTICLES, SERVICES } from "../../lib/internal-links";
import { localizedPath } from "../../lib/i18n/routes";

/*
 * English long-form content of /en/services/b2b-appointment-setting (rendered by ServiceLongForm).
 * Same shape as prise-rendez-vous.js. Translation only: no figure that is not already on the
 * French page (10 meetings minimum per campaign), no price, no client result.
 * Articles exist in French only: their label says so.
 */
const service = ([frHref], text) => ({ href: localizedPath(frHref, "en"), text });
const article = ([href], text) => ({ href, text: `${text} (in French)` });

export const PRISE_RDV_CONTENT = {
  sections: [
    {
      title: "What is a qualified meeting?",
      paragraphs: [
        "A B2B meeting is not qualified because it has been booked: it is qualified because it meets criteria you wrote down in advance. Without them, “meeting obtained” can mean a mere courtesy on the phone, or a decision-maker with neither a need nor a budget.",
        "We set these criteria with you before the first contact. They usually cover four points: an identified need (or a problem your offer solves), a contact who has the power to decide or strongly influence the decision, a timeline compatible with your sales cycle, and a budget or the ability to free one up. This is the logic of the BANT method, adapted to the way you sell.",
        [
          "This written definition is also what makes it possible to compare providers and to measure a program honestly. We come back to it in our article on ",
          article(ARTICLES.kpiProspection, "prospecting metrics"),
          ".",
        ],
      ],
    },
    {
      title: "How we get meetings",
      paragraphs: [
        "A meeting is the last link in a chain of work. Each step has a deliverable, and you can make corrections before the next one starts.",
      ],
      items: [
        {
          title: "Targeting and database",
          text: [
            "The ideal customer is defined with you (industry, size, role, buying signals), then the contact database is built or cleaned. See the ",
            service(SERVICES.fichier, "B2B prospect database"),
            " page.",
          ],
        },
        {
          title: "Multichannel approach",
          text: [
            "Email, LinkedIn and phone are chained in a single sequence, with messages written for each segment and approved with you. The phone channel is detailed on the ",
            service(SERVICES.teleprospection, "B2B telemarketing"),
            " page.",
          ],
        },
        {
          title: "Qualification",
          text: "When a contact shows interest, a qualification call checks your criteria. If they are not met, the contact is not passed on: one meeting fewer is better than a meeting that wastes your sales reps' time.",
        },
        {
          title: "Appointment setting and briefing",
          text: "The meeting is placed directly in the calendar of the right person on your team, along with a written brief on the contact and their context.",
        },
      ],
    },
    {
      title: "What the briefing contains",
      paragraphs: [
        "A successful meeting is prepared. Every meeting booked comes with a written brief, so that your sales rep does not have to rediscover everything at the start of the conversation.",
      ],
      items: [
        {
          title: "The contact and their company",
          text: "Role, scope, company context and business, as they emerged from our conversations.",
        },
        {
          title: "The stated need",
          text: "What the person said in their own words, and what led them to accept the conversation.",
        },
        {
          title: "Objections already handled",
          text: "What has been discussed and what remains to be addressed, to avoid covering the same ground twice.",
        },
        {
          title: "Leads to explore",
          text: "The opportunities identified and the useful questions to ask during the meeting.",
        },
      ],
    },
    {
      title: "Calendar and CRM in sync",
      paragraphs: [
        "Time slots are managed directly in your calendar (Google or Outlook), to avoid double bookings and back-and-forth emails. The brief is sent to your CRM, in the same place as the rest of the contact's history: your sales reps don't have one more tool to check.",
        "Before launch, we agree with you on availability windows, the number of meetings your team can handle per week, and who receives each type of meeting.",
      ],
    },
    {
      title: "Preparing your team to take the meetings",
      paragraphs: [
        "An appointment setting program only produces sales if the meetings are handled well. Three habits make a real difference on the client side.",
      ],
      items: [
        {
          title: "Read the brief before the call",
          text: "A few minutes of preparation change the quality of the conversation and show the contact that they have been listened to.",
        },
        {
          title: "Report back quickly",
          text: "Say within a few days whether the meeting took place, what came of it, and why it did not go further if that is the case. This feedback is used to refine the qualification criteria.",
        },
        {
          title: "Ensure the follow-up",
          text: "A meeting with no next step proposed in the following days loses most of its value. The next step should be decided during the conversation.",
        },
      ],
    },
    {
      title: "Measuring meetings",
      paragraphs: [
        "Count the meetings held rather than booked, then track what becomes of them. The gap between booked and held shows the quality of the qualification and confirmation; the gap between held meetings and opportunities shows how well the target matches your offer.",
        "To compare two programs or two periods, calculate the cost per meeting held: the program's total budget divided by the number of meetings actually held, then compare it with the average value of a sale for you. A cheap meeting that rarely converts actually costs more than a more expensive, well-qualified one.",
      ],
    },
  ],

  faqTitle: "B2B appointment setting: your questions",
  faqs: [
    [
      "Who defines what a qualified meeting is?",
      "You, with us, before the first contact. The criteria (need, contact, timeline, budget) are written down and adapted to the way you sell. Each meeting is passed on with the answers obtained against these criteria.",
    ],
    [
      "How do the meetings reach our calendars?",
      "Directly in your Google or Outlook calendar, in the time slots you agreed with us, with the related brief in your CRM.",
    ],
    [
      "Is there a minimum number of meetings?",
      [
        "The Pay-per-Meeting offer covers a minimum of 10 meetings per campaign. Details of the offers are on the ",
        service(SERVICES.offres, "Offers and pricing"),
        " page.",
      ],
    ],
    [
      "What happens if a prospect does not show up to the meeting?",
      "A no-show is flagged in the reporting, and we try to reschedule it. The terms that apply to a no-show depend on the offer chosen; they are specified at kickoff.",
    ],
    [
      "How is this different from lead generation?",
      [
        "Lead generation provides interested contacts; appointment setting goes all the way to a conversation booked in your sales reps' calendars, with the brief. See the ",
        service(SERVICES.generationLeads, "B2B lead generation"),
        " page.",
      ],
    ],
    [
      "Can a campaign be paused or adjusted?",
      "The messages, the target and the pace are reviewed with you every week. If a segment does not produce useful meetings, it is removed or reworked.",
    ],
  ],

  related: {
    services: [
      [localizedPath(SERVICES.teleprospection[0], "en"), "B2B telemarketing", "The calls that qualify prospects and open the door to meetings."],
      [localizedPath(SERVICES.generationLeads[0], "en"), "B2B lead generation", "Feeding your pipeline with qualified leads."],
      [localizedPath(SERVICES.externalisee[0], "en"), "Outsourced sales prospecting", "Delegating all of your prospecting to a dedicated team."],
      [localizedPath(SERVICES.qualification[0], "en"), "B2B lead qualification", "Qualifying the leads you already have."],
    ],
    articles: [
      [ARTICLES.vraiCout[0], "Insourcing or outsourcing your prospecting: the real cost (in French)", "Why and when to outsource prospecting."],
      [ARTICLES.kpiProspection[0], "Sales prospecting KPIs: measuring and managing performance (in French)", "Measuring prospecting: the useful metrics."],
      [ARTICLES.prospectionPme[0], "Sales prospecting for SMEs: the essential strategies (in French)", "Structuring prospecting in an SME."],
    ],
  },
};
