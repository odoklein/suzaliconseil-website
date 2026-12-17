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

const COPY = {
  fr: {
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Prospection commerciale", href: "/services/commercial" },
      { label: "Téléprospection B2B", href: "/services/teleprospection-b2b" },
    ],
    // What a client can check in the contract and the first weeks, shared with
    // the other commercial pages (see the offers catalogue).
    figures: [
      { value: "7 jours", label: "Pour lancer les appels après validation du ciblage" },
      { value: "150 € HT", label: "Par rendez-vous validé et honoré" },
      { value: "1 brief", label: "Écrit avant chaque rendez-vous posé" },
      { value: "Hebdo", label: "Reporting des appels, contacts et rendez-vous" },
    ],
    benefits: [
      {
        title: "Gain de Temps Radical",
        description:
          "Vos closers ne perdent plus de temps à qualifier. Ils entrent en scène uniquement sur des prospects chauds avec un besoin identifié et un budget validé.",
        meta: "Prospects qualifiés avant transfert",
      },
      {
        title: "Expertise Passage de Barrage",
        description:
          "Nous maîtrisons l'art de contourner les filtres et secrétariats pour parler directement aux décideurs.",
        meta: "Accès direct aux décideurs",
      },
      {
        title: "Data Enrichment CRM",
        description:
          "Chaque appel enrichit votre CRM : noms, emails directs, projets en cours, technologies utilisées et organigramme décisionnel complet.",
        meta: "CRM enrichi à chaque appel",
      },
    ],
    steps: [
      {
        title: "Ciblage & Persona",
        description:
          "Identification fine de votre interlocuteur idéal : secteur d'activité, taille critique, tech-stack utilisé et signaux d'achat.",
      },
      {
        title: "Scripts Dynamiques",
        description:
          "Pas de lecture robotique. Un argumentaire fluide basé sur l'empathie, l'écoute active et la création de valeur immédiate.",
      },
      {
        title: "Qualification BANT Stricte",
        description:
          "Budget, Autorité, Besoin, Timeline. Un rendez-vous n'est fixé que si le prospect est mature et prêt à avancer.",
      },
      {
        title: "Briefing de Passation",
        description:
          "Vous recevez un résumé complet (contexte, besoins, objections levées) avant chaque rendez-vous fixé dans votre agenda.",
      },
    ],
    capabilities: [
      { title: "Agents Dédiés", text: "Formés à votre proposition de valeur unique" },
      { title: "Passage de Barrages", text: "Le bon interlocuteur, pas le standard" },
      { title: "Agenda Synchronisé", text: "Briefing transmis automatiquement via votre CRM" },
      { title: "Performance Tracking", text: "Dashboard temps réel : appels, contacts, RDV fixés" },
    ],
    heroTitle: "Agence de téléprospection B2B en France",
    heroIntro: (
      <p>
        Transformez le téléphone en <strong>levier de croissance immédiat</strong>. Nos{" "}
        <strong>Business Developers experts</strong>{" "}
        gèrent le passage de barrage, la détection
        d&apos;opportunités et la <strong>qualification BANT</strong>{" "}
        pour remplir l&apos;agenda
        de vos commerciaux avec des rendez-vous ultra-qualifiés.
      </p>
    ),
    primaryAction: "Lancer ma campagne d'appels",
    methodAction: "Découvrir notre méthode",
    imageAlt: "Membre de l'équipe commerciale en appel à son poste",
    heroNotes: ["Conformité RGPD", "Démarrage sous 7 jours", "Sans engagement"],
    whyTitle: (
      <>
        L&apos;Art de la Prospection <Marker>Téléphonique</Marker> B2B
      </>
    ),
    whyIntro: (
      <>
        Externaliser votre <strong className="font-semibold text-[#0D332B]">téléprospection</strong>{" "}
        n&apos;est pas seulement une question d&apos;appels, c&apos;est une question d&apos;
        <strong className="font-semibold text-[#0D332B]">image de marque</strong> et de{" "}
        <strong className="font-semibold text-[#0D332B]">détection fine des besoins</strong>.
      </>
    ),
    methodTitle: "Une Méthode Centrée sur la Qualité",
    closingTitle: "Prêt à remplir l'agenda de vos commerciaux ?",
    closingIntro: (
      <>
        Nos campagnes de <strong className="font-semibold text-[#F7FAF8]">téléprospection B2B</strong>{" "}
        démarrent sous 7 jours après validation du ciblage, dans le respect du RGPD.
        <span className="mt-5 block font-mono text-[0.8rem] tracking-normal text-[#B9CBC4]">
          Briefing avant chaque RDV · Reporting hebdomadaire · Sans engagement
        </span>
      </>
    ),
    closingPrimary: "Demander mon audit gratuit",
    slotLabel: "Audit gratuit",
    slotMeta: "sans engagement",
  },
  en: {
    breadcrumbs: [
      { label: "Services", href: "/en/services" },
      { label: "Sales prospecting", href: "/en/services/sales" },
      { label: "B2B telemarketing", href: "/en/services/b2b-telemarketing" },
    ],
    figures: [
      { value: "7 days", label: "To start calling once the targeting is approved" },
      { value: "€150 excl. VAT", label: "Per validated meeting that takes place" },
      { value: "1 brief", label: "Written before each meeting booked" },
      { value: "Weekly", label: "Reporting on calls, contacts and meetings" },
    ],
    benefits: [
      {
        title: "Radical Time Savings",
        description:
          "Your closers no longer waste time qualifying. They step in only on hot prospects with an identified need and a validated budget.",
        meta: "Prospects qualified before handover",
      },
      {
        title: "Getting Past Gatekeepers",
        description:
          "We have mastered the art of getting past filters and assistants to speak directly with decision-makers.",
        meta: "Direct access to decision-makers",
      },
      {
        title: "CRM Data Enrichment",
        description:
          "Every call enriches your CRM: names, direct emails, ongoing projects, technologies in use and the full decision-making org chart.",
        meta: "CRM enriched with every call",
      },
    ],
    steps: [
      {
        title: "Targeting & Persona",
        description:
          "Precise identification of your ideal contact: industry, critical size, tech stack in use and buying signals.",
      },
      {
        title: "Dynamic Scripts",
        description:
          "No robotic reading. A natural pitch built on empathy, active listening and immediate value creation.",
      },
      {
        title: "Strict BANT Qualification",
        description:
          "Budget, Authority, Need, Timeline. A meeting is set only if the prospect is mature and ready to move forward.",
      },
      {
        title: "Handover Briefing",
        description:
          "You receive a full summary (context, needs, objections handled) before each meeting set in your calendar.",
      },
    ],
    capabilities: [
      { title: "Dedicated Agents", text: "Trained on your unique value proposition" },
      { title: "Past the Gatekeeper", text: "The right person, not the switchboard" },
      { title: "Synced Calendar", text: "Briefing sent automatically through your CRM" },
      { title: "Performance Tracking", text: "Real-time dashboard: calls, contacts, meetings set" },
    ],
    heroTitle: "B2B telemarketing agency in France",
    heroIntro: (
      <p>
        Turn the phone into an <strong>immediate growth lever</strong>. Our{" "}
        <strong>expert Business Developers</strong>{" "}
        handle getting past gatekeepers, spotting
        opportunities and <strong>BANT qualification</strong>{" "}
        to fill your sales reps&apos; calendars
        with highly qualified meetings.
      </p>
    ),
    primaryAction: "Launch my calling campaign",
    methodAction: "Discover our method",
    imageAlt: "Sales team member on a call at their desk",
    heroNotes: ["GDPR compliant", "Launch within 7 days", "No commitment"],
    whyTitle: (
      <>
        The Art of B2B <Marker>Phone</Marker> Prospecting
      </>
    ),
    whyIntro: (
      <>
        Outsourcing your <strong className="font-semibold text-[#0D332B]">telemarketing</strong>{" "}
        is not just a matter of making calls; it is a matter of{" "}
        <strong className="font-semibold text-[#0D332B]">brand image</strong> and{" "}
        <strong className="font-semibold text-[#0D332B]">precise needs detection</strong>.
      </>
    ),
    methodTitle: "A Method Focused on Quality",
    closingTitle: "Ready to fill your sales reps' calendars?",
    closingIntro: (
      <>
        Our <strong className="font-semibold text-[#F7FAF8]">B2B telemarketing</strong>{" "}
        campaigns start within 7 days of targeting approval, in compliance with GDPR.
        <span className="mt-5 block font-mono text-[0.8rem] tracking-normal text-[#B9CBC4]">
          Briefing before each meeting · Weekly reporting · No commitment
        </span>
      </>
    ),
    closingPrimary: "Request my free audit",
    slotLabel: "Free audit",
    slotMeta: "no commitment",
  },
};

export default function TeleprospectionClient({ children }) {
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
            <MagneticButton href="#methode" variant="outline-light" className="w-full whitespace-nowrap sm:w-auto">
              {t.methodAction}
            </MagneticButton>
          </>
        }
        image="/images/equipe/equipe-2-v3.webp"
        imageAlt={t.imageAlt}
      >
        <HeroNotes
          items={t.heroNotes}
        />
      </PageHero>

      {/* Why: the three benefits as ledger rows, the figures kept modest below. */}
      <section className="bg-[#F6F7F4] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            className="max-w-4xl"
            title={t.whyTitle}
            intro={t.whyIntro}
          />
          <LedgerList items={t.benefits} className="mt-14 md:mt-20" />
          <FigureRow items={t.figures} className="mt-16 md:mt-24" />
        </div>
      </section>

      {/* Method: the four steps on the rail, the pipeline they feed beside them. */}
      <section
        id="methode"
        className="scroll-mt-24 border-t border-[#0D332B]/10 bg-[#FCFDFC] py-24 md:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead className="max-w-4xl" title={t.methodTitle} />

          <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-16">
            <MethodRail steps={t.steps} ground="bg-[#FCFDFC]" className="lg:col-span-7 lg:pt-3" />

            <Reveal variant="focus" className="h-fit lg:sticky lg:top-32 lg:col-span-5">
              <PipelinePanel>
                <ul className="grid gap-x-6 sm:grid-cols-2">
                  {t.capabilities.map((item) => (
                    <li key={item.title} className="border-t border-white/12 py-4">
                      <span className="block text-[15px] font-semibold tracking-[-0.01em]">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-[13px] leading-relaxed text-[#B9CBC4]">
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </PipelinePanel>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Partie éditoriale longue (voir ServiceLongForm) */}
      {children}

      <ClosingCta
        title={t.closingTitle}
        intro={t.closingIntro}
        primary={{ label: t.closingPrimary, href: localizedPath("/contact", locale) }}
        slotLabel={t.slotLabel}
        slotMeta={t.slotMeta}
      />
    </div>
  );
}
