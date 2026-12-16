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
      { label: "Génération de leads B2B", href: "/services/generation-leads-b2b" },
    ],
    // Offer terms from the catalogue, the same on every commercial page.
    figures: [
      { value: "7 jours", label: "Pour lancer la campagne après validation du ciblage" },
      { value: "4 canaux", label: "Email, LinkedIn, téléphone et SMS dans une séquence" },
      { value: "5 appels", label: "Maximum par lead, sur 10 jours, pour le qualifier" },
      { value: "Hebdo", label: "Reporting et point hebdomadaire" },
    ],
    levers: [
      {
        title: "Ciblage ICP Granulaire",
        description:
          "Définition précise de votre Ideal Customer Profile : secteur, taille, technologie, budget, signaux d'achat.",
      },
      {
        title: "Sourcing Multicanal Synchronisé",
        description:
          "Cold emailing, LinkedIn Sales Navigator, téléprospection et retargeting publicitaire orchestrés.",
      },
      {
        title: "Qualification BANT Stricte",
        description:
          "Budget, Authority, Need, Timeline : seuls les prospects matures passent à votre équipe commerciale.",
      },
      {
        title: "Objectifs écrits au cadrage",
        description:
          "Volume visé, critères de qualification et rythme de reporting sont fixés ensemble avant le premier envoi, puis revus chaque semaine.",
      },
    ],
    engine: [
      { title: "Sourcing Data", text: "Base enrichie et vérifiée en temps réel via Sales Intelligence." },
      {
        title: "Multi-Canal",
        text: (
          <>
            Email, LinkedIn et téléphone combinés dans{" "}
            <strong className="font-semibold text-[#F7FAF8]">une même séquence</strong>.
          </>
        ),
      },
      { title: "Qualification", text: "Zéro lead froid. Seuls les décideurs intéressés." },
      { title: "Suivi CRM", text: "Chaque contact et chaque échange tracés dans SuzaLink CRM." },
    ],
    steps: [
      { title: "ICP & Persona", description: "Définition de votre client idéal et segmentation comportementale" },
      { title: "Data Sourcing", description: "Extraction et enrichissement de bases de données B2B qualifiées" },
      { title: "Activation", description: "Lancement des campagnes multicanales synchronisées" },
      { title: "Qualification", description: "Scoring BANT et validation de l'intérêt commercial" },
      { title: "Closing Sync", description: "Transfert CRM et accompagnement de vos commerciaux" },
    ],
    commitments: [
      { value: "7 jours", label: "Lancement", note: "Après validation du ciblage et des messages" },
      { value: "Écrits", label: "Objectifs", note: "Fixés au cadrage, revus chaque semaine" },
      { value: "7 € HT", label: "Par lead qualifié", note: "Offre Qualification de leads, dès 100 leads" },
      { value: "Hebdo", label: "Reporting", note: "Volumes, réponses et rendez-vous" },
    ],
    heroTitle: "Agence de génération de leads B2B qualifiés",
    heroIntro: (
      <p>
        Remplissez votre <strong>pipeline commercial</strong> avec des prospects B2B
        ultra-qualifiés et prêts à acheter. Nous déployons les meilleures stratégies de{" "}
        <strong>sourcing multicanal</strong>, <strong>qualification BANT</strong> et{" "}
        <strong>lead nurturing</strong> pour alimenter vos commerciaux en opportunités réelles.
      </p>
    ),
    primaryAction: "Obtenir un audit gratuit",
    methodAction: "Découvrir notre méthode",
    imageAlt: "Trois membres de l'équipe de prospection dans l'open space, dont un au casque",
    heroNotes: ["Conformité RGPD", "Démarrage sous 7 jours", "Sans engagement"],
    challengeTitle: (
      <>
        Le Défi de la <Marker>Génération</Marker> de Leads B2B en France
      </>
    ),
    challengeIntro: (
      <>
        Vos commerciaux perdent du temps sur des{" "}
        <strong className={STRONG}>prospects qui n&apos;achèteront pas</strong>. Nous transformons ce temps en{" "}
        <strong className={STRONG}>opportunités commerciales concrètes</strong> grâce à notre
        méthodologie éprouvée de <strong className={STRONG}>lead generation B2B</strong>.
      </>
    ),
    processTitle: "Notre Processus de Lead Generation en 5 Étapes",
    processIntro: (
      <>
        Une méthodologie <strong className={STRONG}>data-driven</strong> pour transformer vos
        données en <strong className={STRONG}>contrats signés</strong>.
      </>
    ),
    closingTitle: "Prêt à remplir votre pipeline commercial ?",
    closingIntro:
      "Un audit gratuit de votre prospection actuelle : votre cible, vos messages, vos canaux. Vous repartez avec un plan, que vous travailliez avec nous ou non.",
    closingPrimary: "Démarrer mon audit gratuit",
    slotLabel: "Audit gratuit",
    slotMeta: "offert",
  },
  en: {
    breadcrumbs: [
      { label: "Services", href: "/en/services" },
      { label: "Sales prospecting", href: "/en/services/sales" },
      { label: "B2B lead generation", href: "/en/services/b2b-lead-generation" },
    ],
    figures: [
      { value: "7 days", label: "To launch the campaign once the targeting is approved" },
      { value: "4 channels", label: "Email, LinkedIn, phone and SMS in one sequence" },
      { value: "5 calls", label: "Maximum per lead, over 10 days, to qualify it" },
      { value: "Weekly", label: "Reporting and weekly check-in" },
    ],
    levers: [
      {
        title: "Granular ICP Targeting",
        description:
          "Precise definition of your Ideal Customer Profile: industry, size, technology, budget, buying signals.",
      },
      {
        title: "Synchronized Multichannel Sourcing",
        description:
          "Cold emailing, LinkedIn Sales Navigator, telemarketing and ad retargeting, orchestrated together.",
      },
      {
        title: "Strict BANT Qualification",
        description:
          "Budget, Authority, Need, Timeline: only mature prospects are passed on to your sales team.",
      },
      {
        title: "Goals written at kickoff",
        description:
          "Target volume, qualification criteria and reporting cadence are set together before the first send, then reviewed every week.",
      },
    ],
    engine: [
      { title: "Data Sourcing", text: "A database enriched and verified in real time through Sales Intelligence." },
      {
        title: "Multichannel",
        text: (
          <>
            Email, LinkedIn and phone combined in{" "}
            <strong className="font-semibold text-[#F7FAF8]">a single sequence</strong>.
          </>
        ),
      },
      { title: "Qualification", text: "Zero cold leads. Only interested decision-makers." },
      { title: "CRM Tracking", text: "Every contact and every exchange tracked in SuzaLink CRM." },
    ],
    steps: [
      { title: "ICP & Persona", description: "Definition of your ideal customer and behavioral segmentation" },
      { title: "Data Sourcing", description: "Extraction and enrichment of qualified B2B databases" },
      { title: "Activation", description: "Launch of synchronized multichannel campaigns" },
      { title: "Qualification", description: "BANT scoring and validation of commercial interest" },
      { title: "Closing Sync", description: "CRM handover and support for your sales reps" },
    ],
    commitments: [
      { value: "7 days", label: "Launch", note: "Once the targeting and messages are approved" },
      { value: "Written", label: "Goals", note: "Set at kickoff, reviewed every week" },
      { value: "€7 excl. VAT", label: "Per qualified lead", note: "Lead Qualification offer, from 100 leads" },
      { value: "Weekly", label: "Reporting", note: "Volumes, replies and meetings" },
    ],
    heroTitle: "B2B lead generation agency for qualified leads",
    heroIntro: (
      <p>
        Fill your <strong>sales pipeline</strong> with highly qualified B2B prospects
        who are ready to buy. We deploy the best strategies in{" "}
        <strong>multichannel sourcing</strong>, <strong>BANT qualification</strong> and{" "}
        <strong>lead nurturing</strong> to feed your sales reps with real opportunities.
      </p>
    ),
    primaryAction: "Get a free audit",
    methodAction: "Discover our method",
    imageAlt: "Three members of the prospecting team in the open-plan office, one wearing a headset",
    heroNotes: ["GDPR compliant", "Launch within 7 days", "No commitment"],
    challengeTitle: (
      <>
        The Challenge of B2B Lead <Marker>Generation</Marker> in France
      </>
    ),
    challengeIntro: (
      <>
        Your sales reps waste time on{" "}
        <strong className={STRONG}>prospects who will never buy</strong>. We turn that time into{" "}
        <strong className={STRONG}>concrete sales opportunities</strong> with our
        proven <strong className={STRONG}>B2B lead generation</strong> methodology.
      </>
    ),
    processTitle: "Our 5-Step Lead Generation Process",
    processIntro: (
      <>
        A <strong className={STRONG}>data-driven</strong> methodology to turn your
        data into <strong className={STRONG}>signed contracts</strong>.
      </>
    ),
    closingTitle: "Ready to fill your sales pipeline?",
    closingIntro:
      "A free audit of your current prospecting: your target, your messages, your channels. You leave with a plan, whether you work with us or not.",
    closingPrimary: "Start my free audit",
    slotLabel: "Free audit",
    slotMeta: "free",
  },
};

export default function LeadGenClient({ children }) {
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
        image="/images/equipeprospection.png"
        imageAlt={t.imageAlt}
        imagePosition="68% center"
      >
        <HeroNotes items={t.heroNotes} />
      </PageHero>

      {/* The challenge: four levers as ledger rows, the pipeline they feed beside them. */}
      <section className="bg-[#F6F7F4] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            className="max-w-4xl"
            title={t.challengeTitle}
            intro={t.challengeIntro}
          />

          <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-16">
            <LedgerList items={t.levers} className="lg:col-span-7" />

            <Reveal variant="focus" className="h-fit lg:sticky lg:top-32 lg:col-span-5">
              <PipelinePanel>
                <ul className="grid gap-x-6 sm:grid-cols-2">
                  {t.engine.map((item) => (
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

          <FigureRow items={t.figures} className="mt-16 md:mt-24" />
        </div>
      </section>

      {/* Process: five steps on the rail, the commitments beside them. */}
      <section
        id="processus"
        className="scroll-mt-24 border-t border-[#0D332B]/10 bg-[#FCFDFC] py-24 md:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            className="max-w-4xl"
            title={t.processTitle}
            intro={t.processIntro}
          />

          <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-16">
            <MethodRail steps={t.steps} ground="bg-[#FCFDFC]" className="lg:col-span-7 lg:pt-3" />
            <FigureRow
              items={t.commitments}
              layout="stack"
              className="h-fit lg:sticky lg:top-32 lg:col-span-5"
            />
          </div>
        </div>
      </section>

      {/* Partie éditoriale longue (méthode, cas d'usage, mesure, FAQ, maillage) : voir ServiceLongForm. */}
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
