"use client";

import MagneticButton from "../../ui/MagneticButton";
import {
  PageHero,
  ClosingCta,
  SectionHead,
  LedgerList,
  Marker,
  Reveal,
  MethodRail,
  FigureRow,
} from "../../kit";
import PipelinePanel from "../commercial-shared/PipelinePanel";
import HeroNotes from "../commercial-shared/HeroNotes";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { localizedPath } from "@/lib/i18n/routes";
import { pick } from "@/lib/i18n/pick";

const STRONG = "font-semibold text-[#0D332B]";

const COPY = {
  fr: {
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Prospection commerciale", href: "/services/commercial" },
      { label: "Prise de rendez-vous B2B", href: "/services/prise-rendez-vous-b2b" },
    ],
    benefits: [
      {
        title: "Décideurs Ciblés",
        description:
          "Nous identifions les interlocuteurs clés (C-Level, VP, Directeurs) ayant le pouvoir de signature et le budget décisionnel.",
        meta: "C-Level · Contacts directs",
      },
      {
        title: "Qualification BANT",
        description:
          "Budget, Autorité, Besoin, Timeline. Chaque rendez-vous est passé au crible de notre méthodologie de qualification stricte.",
        meta: "Budget · Autorité · Besoin · Délai",
      },
      {
        title: "Sync Agenda & CRM",
        description:
          "Nous gérons les créneaux directement dans votre calendrier (Google, Outlook) avec briefing complet transmis via votre CRM.",
        meta: "Auto · Synchronisation",
      },
      {
        title: "Payé au rendez-vous validé",
        description:
          "Vos commerciaux se concentrent sur le closing. La part variable s'applique aux rendez-vous validés selon vos critères.",
        meta: "150 € HT · Par RDV validé",
      },
    ],
    steps: [
      {
        title: "Ciblage Stratégique ICP",
        description:
          "Définition précise du profil client idéal (Ideal Customer Profile) : secteur, taille, budget, technologie, signaux d'achat. Sourcing des contacts qualifiés via Sales Intelligence.",
      },
      {
        title: "Approche Multicanal Synchronisée",
        description:
          "Email personnalisé, LinkedIn Social Selling et téléphone orchestrés pour engager le prospect de manière non-intrusive et professionnelle.",
      },
      {
        title: "Audit de l'Intérêt & BANT",
        description:
          "Validation du besoin réel, de la maturité du projet et des critères BANT (Budget, Autorité, Need, Timeline) lors d'un pré-appel de qualification.",
      },
      {
        title: "Fixation RDV & Briefing Complet",
        description:
          "Le rendez-vous est posé dans votre agenda. Vous recevez un briefing détaillé sur le prospect : contexte, besoins, objections levées, opportunités identifiées.",
      },
    ],
    // Offer terms (see "Vente au Rendez-Vous" in the catalogue), not outcomes.
    outcomes: [
      { value: "10 RDV", label: "Minimum par campagne" },
      { value: "150 € HT", label: "Par rendez-vous validé et honoré" },
    ],
    heroTitle: "Prise de rendez-vous B2B qualifiés",
    heroIntro: (
      <p>
        Remplissez votre <strong>agenda commercial</strong> avec des opportunités
        ultra-qualifiées. Nous identifions les <strong>décideurs B2B</strong>, validons leur
        intérêt et fixons des rendez-vous stratégiques pour vos équipes de vente.{" "}
        <strong>Qualification BANT stricte</strong>, synchronisation CRM et un briefing avant
        chaque rendez-vous.
      </p>
    ),
    primaryAction: "Remplir mon agenda commercial",
    methodAction: "Découvrir notre méthode",
    imageAlt: "Membre de l'équipe commerciale souriant à son poste, casque autour du cou",
    heroNotes: ["Qualification BANT", "Briefing avant chaque RDV", "Sync CRM automatique"],
    benefitsTitle: (
      <>
        Un Agenda <Marker>Maîtrisé</Marker>, des Ventes Accélérées
      </>
    ),
    benefitsIntro: (
      <>
        Nous appliquons les{" "}
        <strong className={STRONG}>critères de qualification les plus stricts</strong> pour vous
        garantir des échanges à <strong className={STRONG}>haute valeur ajoutée</strong>.
      </>
    ),
    processTitle: "Notre Processus de Qualification en 4 Étapes",
    panelTitle: "Vos commerciaux ne prospectent plus",
    panelText: (
      <>
        Nous trouvons, qualifions et posons le rendez-vous. Votre équipe reçoit le
        briefing et n&apos;a plus qu&apos;à{" "}
        <strong className="font-semibold text-[#F7FAF8]">mener l&apos;échange</strong>.
      </>
    ),
    closingTitle: "Des rendez-vous qualifiés, payés quand ils ont lieu",
    closingLine: "Ciblage ICP · Qualification BANT · Sync CRM · 150 € HT par RDV honoré",
    closingPrimary: "Démarrer ma prise de RDV",
    slotLabel: "Prise de RDV",
    slotMeta: "sans engagement",
  },
  en: {
    breadcrumbs: [
      { label: "Services", href: "/en/services" },
      { label: "Sales prospecting", href: "/en/services/sales" },
      { label: "B2B appointment setting", href: "/en/services/b2b-appointment-setting" },
    ],
    benefits: [
      {
        title: "Targeted Decision-Makers",
        description:
          "We identify the key contacts (C-level, VPs, Directors) who have signing authority and control the budget.",
        meta: "C-level · Direct contacts",
      },
      {
        title: "BANT Qualification",
        description:
          "Budget, Authority, Need, Timeline. Every meeting is screened through our strict qualification methodology.",
        meta: "Budget · Authority · Need · Timeline",
      },
      {
        title: "Calendar & CRM Sync",
        description:
          "We manage time slots directly in your calendar (Google, Outlook), with a full briefing sent through your CRM.",
        meta: "Automatic · Sync",
      },
      {
        title: "Paid per validated meeting",
        description:
          "Your sales reps focus on closing. The variable fee applies to meetings validated against your criteria.",
        meta: "€150 excl. VAT · Per validated meeting",
      },
    ],
    steps: [
      {
        title: "Strategic ICP Targeting",
        description:
          "Precise definition of your Ideal Customer Profile: industry, size, budget, technology, buying signals. Qualified contacts sourced through Sales Intelligence.",
      },
      {
        title: "Synchronized Multichannel Approach",
        description:
          "Personalized email, LinkedIn social selling and phone calls orchestrated to engage the prospect in a non-intrusive, professional way.",
      },
      {
        title: "Interest Audit & BANT",
        description:
          "Validation of the real need, the project's maturity and the BANT criteria (Budget, Authority, Need, Timeline) during a qualification pre-call.",
      },
      {
        title: "Meeting Booked & Full Briefing",
        description:
          "The meeting is placed in your calendar. You receive a detailed briefing on the prospect: context, needs, objections handled, opportunities identified.",
      },
    ],
    outcomes: [
      { value: "10 meetings", label: "Minimum per campaign" },
      { value: "€150 excl. VAT", label: "Per validated meeting that takes place" },
    ],
    heroTitle: "B2B appointment setting with qualified meetings",
    heroIntro: (
      <p>
        Fill your <strong>sales calendar</strong> with highly qualified
        opportunities. We identify <strong>B2B decision-makers</strong>, validate their
        interest and set strategic meetings for your sales teams.{" "}
        <strong>Strict BANT qualification</strong>, CRM sync and a briefing before
        every meeting.
      </p>
    ),
    primaryAction: "Fill my sales calendar",
    methodAction: "Discover our method",
    imageAlt: "Sales team member smiling at their desk, headset around the neck",
    heroNotes: ["BANT qualification", "Briefing before each meeting", "Automatic CRM sync"],
    benefitsTitle: (
      <>
        A <Marker>Controlled</Marker> Calendar, Faster Sales
      </>
    ),
    benefitsIntro: (
      <>
        We apply the{" "}
        <strong className={STRONG}>strictest qualification criteria</strong> to
        guarantee you <strong className={STRONG}>high-value</strong> conversations.
      </>
    ),
    processTitle: "Our 4-Step Qualification Process",
    panelTitle: "Your sales reps no longer prospect",
    panelText: (
      <>
        We find, qualify and book the meeting. Your team receives the
        briefing and only has to{" "}
        <strong className="font-semibold text-[#F7FAF8]">lead the conversation</strong>.
      </>
    ),
    closingTitle: "Qualified meetings, paid for when they take place",
    closingLine: "ICP targeting · BANT qualification · CRM sync · €150 excl. VAT per meeting attended",
    closingPrimary: "Start my appointment setting",
    slotLabel: "Appointment setting",
    slotMeta: "no commitment",
  },
};

export default function PriseRdvClient({ children }) {
  const locale = useLocale();
  const t = pick(COPY, locale);

  return (
    <div className="bg-[#F6F7F4] text-[#0D332B]">
      <PageHero
        title={t.heroTitle}
        breadcrumbs={t.breadcrumbs}
        intro={t.heroIntro}
        actions={
          <>
            <MagneticButton href={localizedPath("/contact", locale)} variant="primary" className="w-full whitespace-nowrap sm:w-auto">
              {t.primaryAction}
            </MagneticButton>
            <MagneticButton href="#processus" variant="outline-light" className="w-full whitespace-nowrap sm:w-auto">
              {t.methodAction}
            </MagneticButton>
          </>
        }
        image="/images/equipe/equipe-6-v3.webp"
        imageAlt={t.imageAlt}
      >
        <HeroNotes items={t.heroNotes} />
      </PageHero>

      {/* Benefits: four ledger rows, each with its figure as a data line. */}
      <section className="bg-[#F6F7F4] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            className="max-w-4xl"
            title={t.benefitsTitle}
            intro={t.benefitsIntro}
          />
          <LedgerList items={t.benefits} className="mt-14 md:mt-20" />
        </div>
      </section>

      {/* Process: four steps on the rail, the agenda they fill beside them. */}
      <section
        id="processus"
        className="scroll-mt-24 border-t border-[#0D332B]/10 bg-[#FCFDFC] py-24 md:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead className="max-w-4xl" title={t.processTitle} />

          <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-16">
            <MethodRail steps={t.steps} ground="bg-[#FCFDFC]" className="lg:col-span-7 lg:pt-3" />

            <Reveal variant="focus" className="h-fit lg:sticky lg:top-32 lg:col-span-5">
              <PipelinePanel>
                <h3 className="font-heading text-[1.5rem] font-semibold leading-tight tracking-[-0.03em]">
                  {t.panelTitle}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-[#B9CBC4]">
                  {t.panelText}
                </p>
                <FigureRow items={t.outcomes} tone="ink" className="mt-6" />
              </PipelinePanel>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Partie éditoriale longue (voir ServiceLongForm) */}
      {children}

      <ClosingCta
        title={t.closingTitle}
        intro={
          <span className="block font-mono text-[0.85rem] tracking-normal md:text-[0.9rem]">
            {t.closingLine}
          </span>
        }
        primary={{ label: t.closingPrimary, href: localizedPath("/contact", locale) }}
        slotLabel={t.slotLabel}
        slotMeta={t.slotMeta}
      />
    </div>
  );
}
