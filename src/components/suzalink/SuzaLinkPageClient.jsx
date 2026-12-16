"use client";

import MagneticButton from "../ui/MagneticButton";
import { PageHero, ClosingCta, SectionHead, Reveal, LedgerList, FaqList, Marker } from "../kit";
import PortalMock from "./PortalMock";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { localizedPath } from "@/lib/i18n/routes";
import { pick } from "@/lib/i18n/pick";

/*
 * /suzalink-crm — the client portal as a selling point.
 * Every sentence describes what the portal does today (src/app/portal,
 * src/lib/portal-data.js). Do not add a feature to this page before it exists there.
 *
 * TODO SUZALI : sécurité et données (hébergement, durée de conservation, accès en fin
 * de mission) — section à écrire quand ces informations seront fournies.
 * TODO SUZALI : préciser si l'espace client est inclus dans toutes les offres.
 */

const VIEWS = [
  {
    title: "Tableau de bord",
    description:
      "Quatre compteurs : contacts appelés par l'équipe, contacts en attente d'un rendez-vous, rendez-vous planifiés, rendez-vous de la semaine.",
    meta: "Vue d'ensemble",
  },
  {
    title: "Contacts",
    description:
      "Chaque décideur contacté, avec son entreprise, ses coordonnées et son statut : contacté, qualifié, RDV planifié, gagné ou perdu. Recherche et filtre par statut.",
    meta: "Le détail",
  },
  {
    title: "Rendez-vous",
    description:
      "Les rendez-vous à venir et l'historique, avec leur date, leur statut (planifié, terminé, annulé, absent), le lien visio et les notes de l'équipe.",
    meta: "L'agenda",
  },
];

const REASONS = [
  {
    title: "Vous voyez le travail pendant qu'il se fait",
    description:
      "Pas besoin d'attendre la fin du mois : un contact appelé ce matin apparaît dans votre espace avec son statut.",
  },
  {
    title: "Chaque rendez-vous garde sa trace",
    description:
      "Date, statut, lien visio et notes restent attachés au rendez-vous. Votre commercial sait qui il rencontre et pourquoi.",
  },
  {
    title: "Le point hebdomadaire part des mêmes données",
    description:
      "Les chiffres discutés chaque semaine sont ceux que vous consultez vous-même. Aucune présentation à part, aucun écart.",
  },
];

const FAQ = [
  {
    question: "Comment accède-t-on à l'espace client SuzaLink ?",
    answer:
      "Avec un identifiant et un code d'accès propres à votre entreprise, que nous vous transmettons pour votre mission. Vous ne voyez que vos propres contacts et rendez-vous.",
  },
  {
    question: "Que voit-on dans l'espace client ?",
    answer:
      "Un tableau de bord avec quatre compteurs, la liste des contacts appelés par l'équipe avec leur statut, et vos rendez-vous à venir et passés avec leur lien visio et les notes de l'équipe.",
  },
  {
    question: "SuzaLink remplace-t-il notre CRM ?",
    answer:
      "Non. SuzaLink est l'outil avec lequel notre équipe pilote votre prospection. Vos commerciaux gardent leur CRM : l'intégration à votre CRM fait partie de l'offre Growth Standard.",
  },
  {
    question: "Qui met à jour les informations ?",
    answer:
      "L'équipe Suzali qui mène votre prospection. Les statuts des contacts et les rendez-vous sont enregistrés dans SuzaLink au fil des appels, puis affichés dans votre espace.",
  },
];

const VIEWS_EN = [
  {
    title: "Dashboard",
    description:
      "Four counters: contacts called by the team, contacts awaiting a meeting, scheduled meetings, meetings this week.",
    meta: "Overview",
  },
  {
    title: "Contacts",
    description:
      "Every decision-maker contacted, with their company, contact details and status: contacted, qualified, meeting scheduled, won or lost. Search and filter by status.",
    meta: "The detail",
  },
  {
    title: "Meetings",
    description:
      "Upcoming meetings and their history, with their date, status (scheduled, completed, canceled, no-show), video call link and the team's notes.",
    meta: "The calendar",
  },
];

const REASONS_EN = [
  {
    title: "You see the work as it happens",
    description:
      "No need to wait until the end of the month: a contact called this morning appears in your portal with its status.",
  },
  {
    title: "Every meeting keeps its record",
    description:
      "Date, status, video call link and notes stay attached to the meeting. Your sales rep knows who they are meeting and why.",
  },
  {
    title: "The weekly review starts from the same data",
    description:
      "The figures discussed each week are the ones you check yourself. No separate presentation, no discrepancy.",
  },
];

const FAQ_EN = [
  {
    question: "How do you access the SuzaLink client portal?",
    answer:
      "With a login and an access code specific to your company, which we send you for your engagement. You only see your own contacts and meetings.",
  },
  {
    question: "What can you see in the client portal?",
    answer:
      "A dashboard with four counters, the list of contacts called by the team with their status, and your upcoming and past meetings with their video call link and the team's notes.",
  },
  {
    question: "Does SuzaLink replace our CRM?",
    answer:
      "No. SuzaLink is the tool our team uses to run your prospecting. Your sales reps keep their CRM: integration with your CRM is part of the Growth Standard offer.",
  },
  {
    question: "Who updates the information?",
    answer:
      "The Suzali team running your prospecting. Contact statuses and meetings are recorded in SuzaLink as the calls happen, then displayed in your portal.",
  },
];

/* Service links are French paths; localizedPath() gives the English ones. */
const COPY = {
  fr: {
    views: VIEWS,
    reasons: REASONS,
    faq: FAQ,
    heroTitle: "SuzaLink, l'espace client de votre prospection",
    heroIntro:
      "Votre mission de prospection se pilote dans SuzaLink, le CRM de Suzali Conseil. Avec votre accès, vous suivez les contacts appelés, leur statut et vos rendez-vous, au moment où l'équipe les enregistre.",
    crumb: "SuzaLink CRM",
    seePortal: "Voir l'espace client",
    seeOffers: "Voir les offres",
    viewsTitle: (
      <>
        Trois vues, <Marker>une seule</Marker> source.
      </>
    ),
    viewsIntro:
      "Cliquez sur les onglets : c'est la structure de l'espace client que vous recevez pour votre mission.",
    reasonsTitle: "Un espace consultable, plutôt qu'un rapport mensuel.",
    reasonsIntro: "La transparence promise dans chaque mission, vous la vérifiez vous-même.",
    missionTitle: "Où SuzaLink intervient dans votre mission.",
    services: [
      {
        title: "Prospection commerciale externalisée",
        description: "L'équipe dédiée enregistre chaque contact et chaque rendez-vous dans SuzaLink.",
        href: "/services/prospection-commerciale-externalisee",
      },
      {
        title: "Prise de rendez-vous B2B",
        description: "Les rendez-vous posés apparaissent dans votre espace avec leur date et leurs notes.",
        href: "/services/prise-rendez-vous-b2b",
      },
      {
        title: "Téléprospection B2B",
        description: "Les appels de l'équipe alimentent le statut de chaque contact.",
        href: "/services/teleprospection-b2b",
      },
      {
        title: "Offres et tarifs",
        description: "Comparez les formules de prospection et leurs prix hors taxes.",
        href: "/offres",
      },
    ],
    faqTitle: "Questions sur l'espace client",
    ctaTitle: "Voir comment votre mission se suivrait.",
    ctaIntro:
      "Réservez un appel stratégique gratuit. En 30 minutes, nous regardons votre cible et vous montrons comment la mission se suit dans SuzaLink.",
  },
  en: {
    views: VIEWS_EN,
    reasons: REASONS_EN,
    faq: FAQ_EN,
    heroTitle: "SuzaLink, the client portal for your prospecting",
    heroIntro:
      "Your prospecting engagement is run in SuzaLink, the Suzali Conseil CRM. With your access, you follow the contacts called, their status and your meetings, as soon as the team records them.",
    crumb: "SuzaLink CRM",
    seePortal: "See the client portal",
    seeOffers: "See the offers",
    viewsTitle: (
      <>
        Three views, <Marker>a single</Marker> source.
      </>
    ),
    viewsIntro:
      "Click the tabs: this is the structure of the client portal you receive for your engagement.",
    reasonsTitle: "A portal you can check, rather than a monthly report.",
    reasonsIntro: "The transparency promised in every engagement, you can verify it yourself.",
    missionTitle: "Where SuzaLink fits into your engagement.",
    services: [
      {
        title: "Outsourced sales prospecting",
        description: "The dedicated team records every contact and every meeting in SuzaLink.",
        href: "/services/prospection-commerciale-externalisee",
      },
      {
        title: "B2B appointment setting",
        description: "The meetings booked appear in your portal with their date and notes.",
        href: "/services/prise-rendez-vous-b2b",
      },
      {
        title: "B2B telemarketing",
        description: "The team's calls update the status of each contact.",
        href: "/services/teleprospection-b2b",
      },
      {
        title: "Offers and pricing",
        description: "Compare the prospecting plans and their prices excluding VAT.",
        href: "/offres",
      },
    ],
    faqTitle: "Questions about the client portal",
    ctaTitle: "See how your engagement would be tracked.",
    ctaIntro:
      "Book a free strategy call. In 30 minutes, we look at your target and show you how the engagement is tracked in SuzaLink.",
  },
};

export default function SuzaLinkPageClient() {
  const locale = useLocale();
  const t = pick(COPY, locale);
  return (
    <div className="bg-[#F6F7F4]">
      <PageHero
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumbs={[{ label: t.crumb, href: localizedPath("/suzalink-crm", locale) }]}
        actions={
          <>
            <MagneticButton href="#vues" variant="primary" className="w-full whitespace-nowrap sm:w-auto">
              {t.seePortal}
            </MagneticButton>
            <MagneticButton href={localizedPath("/offres", locale)} variant="outline-light" className="w-full whitespace-nowrap sm:w-auto">
              {t.seeOffers}
            </MagneticButton>
          </>
        }
        align="start"
      />

      {/* The portal, interactive */}
      <section id="vues" className="scroll-mt-24 py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-5">
            <SectionHead
              size="md"
              title={t.viewsTitle}
              intro={t.viewsIntro}
            />
            <Reveal delay={160} className="mt-10">
              <LedgerList items={t.views} />
            </Reveal>
          </div>
          <Reveal variant="focus" delay={120} className="lg:col-span-7 lg:pt-4">
            <PortalMock />
          </Reveal>
        </div>
      </section>

      {/* Why a portal rather than a PDF */}
      <section className="border-t border-[#0D332B]/10 bg-[#FCFDFC] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            size="md"
            className="max-w-3xl"
            title={t.reasonsTitle}
            intro={t.reasonsIntro}
          />
          <Reveal as="ol" delay={160} className="mt-14 grid gap-0 border-t border-[#0D332B]/10 md:mt-16 md:grid-cols-3">
            {t.reasons.map((r, i) => (
              <li
                key={r.title}
                className={`border-b border-[#0D332B]/10 py-8 md:border-b-0 md:py-10 ${i > 0 ? "md:border-l md:pl-8" : ""} ${i < 2 ? "md:pr-8" : ""}`}
              >
                <p className="font-mono text-[12px] text-[#4E605B]">0{i + 1}</p>
                <h3 className="mt-4 font-heading text-[1.35rem] font-semibold leading-tight tracking-[-0.035em] text-[#0D332B]">
                  {r.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#4E605B]">{r.description}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Where it sits in the mission */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            size="md"
            className="max-w-3xl"
            title={t.missionTitle}
          />
          <Reveal delay={160} className="mt-12 md:mt-14">
            <LedgerList
              items={t.services.map((item) => ({ ...item, href: localizedPath(item.href, locale) }))}
            />
          </Reveal>
        </div>
      </section>

      <FaqList
        className="border-t border-[#0D332B]/10"
        title={t.faqTitle}
        items={t.faq}
        locale={locale}
      />

      <ClosingCta
        title={t.ctaTitle}
        intro={t.ctaIntro}
        secondary={{ label: t.seeOffers, href: localizedPath("/offres", locale) }}
      />
    </div>
  );
}
