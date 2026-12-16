/**
 * Études de cas en anglais, pour /en/case-studies.
 *
 * Mêmes ids, même ordre, mêmes images et mêmes clients que ../case-studies.js
 * (source française, inchangée). Les noms de clients réels restent tels quels ;
 * les cas décrits par leur secteur (`aValider: true`) ont un libellé traduit.
 * Aucune métrique, comme en français.
 */
export const CASE_STUDIES = [
  {
    id: "editeur-rh",
    client: "HR software publisher",
    clientLabel: "HR software publisher",
    sector: "SaaS · Human resources",
    metier: "commercial",
    aValider: true,
    summary:
      "An outsourced prospecting team built from scratch to open up the market of multi-site SMEs.",
    contexte:
      "The publisher sold through word of mouth and its partner network. No structured outbound approach, no usable prospect database, and an in-house team too busy with support to pick up the phone.",
    demarche: [
      "Definition of the ideal customer and construction of a qualified prospect database",
      "Writing of the phone, email and LinkedIn sequences in the publisher's voice",
      "Prospecting run by a dedicated team, managed in SuzaLink CRM",
      "Weekly calibration meetings on the objections encountered",
    ],
    livrables: [
      "Segmented and verified prospect database",
      "Call scripts and multichannel sequences",
      "Meeting calendar fed continuously",
      "Shared tracking dashboard",
    ],
    canaux: ["Phone", "Email", "LinkedIn"],
    image: null,
  },
  {
    id: "conseil-energie",
    client: "Energy transition consulting firm",
    clientLabel: "Energy transition consulting firm",
    sector: "Consulting · Energy",
    metier: "commercial",
    aValider: true,
    summary:
      "Qualified appointment setting with industrial management teams that are hard to reach.",
    contexte:
      "A long sales cycle, contacts protected by several gatekeepers, and consultants whose billable time could not go into prospecting. The firm needed meetings that were already qualified, not raw contacts.",
    demarche: [
      "Definition of the qualification criteria with the consultants",
      "Targeting of industrial sites and identification of decision-makers",
      "Getting past gatekeepers and qualifying ahead of the meeting",
      "Handover of the report to the consultant before each meeting",
    ],
    livrables: [
      "Qualified meetings booked directly into calendars",
      "Qualification report for each meeting",
      "Complete history of exchanges in SuzaLink CRM",
    ],
    canaux: ["Phone", "Email"],
    image: null,
  },
  {
    id: "investissement-locatif",
    client: "Investissement Locatif",
    clientLabel: "Investissement Locatif",
    sector: "Real estate · Investment",
    metier: "couture",
    aValider: false,
    summary:
      "A telemarketing campaign and the online booking funnel that receives it, built together.",
    contexte:
      "Investors contacted by phone got lost between the call and booking a meeting. The outbound campaign and the booking tool were run by two different providers, and no one could see the whole journey.",
    demarche: [
      "Takeover of the telemarketing campaign targeting investors",
      "Design of the online booking funnel as a continuation of the call",
      "Integration of both ends: what the advisor says, what the investor sees",
      "Unified tracking of meetings, from the call to the confirmation",
    ],
    livrables: [
      "Telemarketing campaign run",
      "Online booking funnel",
      "Seamless journey between the call and the booking",
    ],
    canaux: ["Phone", "Web"],
    metiers: ["Sales prospecting", "Web development"],
    image: "/projects/investissementLocatif.png",
  },
  {
    id: "zupdeco",
    client: "ZupDeCo",
    clientLabel: "ZupDeCo",
    sector: "Non-profit · Education",
    metier: "couture",
    aValider: false,
    summary:
      "Automated session reminders, connected to the CRM that tracks students and tutors.",
    contexte:
      "Tutoring sessions were missed for lack of a reminder. Notifying each student and each tutor by hand did not scale for the association, and absences only became visible after the fact.",
    demarche: [
      "Mapping of the moments when a reminder changes attendance",
      "Development of an automatic SMS sending system",
      "Direct connection to the CRM that holds students and tutors",
      "Reuse of tracking data so that absences are reported",
    ],
    livrables: [
      "Automatic SMS reminder system",
      "Connection to the existing CRM",
      "Tracking of sessions and attendance",
    ],
    canaux: ["SMS", "CRM"],
    metiers: ["Automation", "Operations"],
    image: "/projects/zupdeco.jpg",
  },
  {
    id: "ekozali",
    client: "Ekozali Fondation",
    clientLabel: "Ekozali Fondation",
    sector: "Foundation · Social impact",
    metier: "tech",
    aValider: false,
    summary:
      "A donation portal paired with a dashboard that makes the impact of projects easy to read.",
    contexte:
      "The foundation collected donations without being able to show what became of them. Donors asked for accountability, reports were put together by hand, and nothing linked a contribution to a funded project.",
    demarche: [
      "Design of the donation journey, from discovery to receipt",
      "Development of the portal and the donor area",
      "Construction of the project tracking dashboard",
      "Go-live and migration of existing content",
    ],
    livrables: [
      "Donation portal",
      "Impact tracking dashboard",
      "Management area for the foundation",
    ],
    canaux: ["Web", "Dashboard"],
    image: "/projects/ekozaliFondation.png",
  },
  {
    id: "mobiservice",
    client: "MobiService",
    clientLabel: "MobiService",
    sector: "Mobility · Passenger transport",
    metier: "tech",
    aValider: false,
    summary:
      "A booking platform that handles drivers on one side and customers on the other.",
    contexte:
      "Bookings came in by phone and by message, drivers were assigned from memory, and customers had no way of knowing the status of their ride.",
    demarche: [
      "Modeling of both sides of the business: drivers and customers",
      "Development of the booking platform",
      "Customer area with real-time ride tracking",
      "Assignment and supervision tools for operations",
    ],
    livrables: [
      "Booking platform",
      "Customer area and real-time tracking",
      "Driver and assignment management",
    ],
    canaux: ["Web", "Real time"],
    image: "/projects/mobiService.png",
  },
  {
    id: "neotrace",
    client: "NeoTrace",
    clientLabel: "NeoTrace",
    sector: "Logistics · Delivery",
    metier: "tech",
    aValider: false,
    summary:
      "A parcel tracking dashboard where anomalies show up before the customer calls.",
    contexte:
      "Client companies found out about delays from their own recipients. The delivery information existed, but it was scattered, and no view brought it together or flagged what was going wrong.",
    demarche: [
      "Consolidation of delivery statuses into a single view",
      "Development of the connected dashboard",
      "Automatic alert system for anomalies",
      "Go-live and support for the teams",
    ],
    livrables: [
      "Real-time tracking dashboard",
      "Automatic alerts",
      "Consolidated view per client company",
    ],
    canaux: ["Dashboard", "Real time"],
    image: "/projects/neotrace.png",
  },
];

export const COMMERCIAL_CASES = CASE_STUDIES.filter(
  (c) => c.metier === "commercial",
);
export const TECH_CASES = CASE_STUDIES.filter((c) => c.metier === "tech");
export const COUTURE_CASES = CASE_STUDIES.filter((c) => c.metier === "couture");
