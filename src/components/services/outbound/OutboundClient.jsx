"use client";

import { Check } from "lucide-react";
import MagneticButton from "../../ui/MagneticButton";
import {
  PageHero,
  ClosingCta,
  SectionHead,
  Reveal,
  LedgerList,
  FaqList,
} from "../../kit";
import FigureStrip from "../commercial-b/FigureStrip";
import { MethodSection } from "../../kit";
import { OUTBOUND_FAQ } from "./outbound-faq";
import { OUTBOUND_FAQ as OUTBOUND_FAQ_EN } from "./outbound-faq.en";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { localizedPath } from "@/lib/i18n/routes";
import { pick } from "@/lib/i18n/pick";

const CONTAINER = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

const COPY = {
  fr: {
    figures: [
      { value: "2 semaines", label: "De cadrage avant le premier envoi" },
      { value: "4 canaux", label: "Email, LinkedIn, téléphone et SMS dans une séquence" },
      { value: "Écrits", label: "Objectifs fixés au cadrage, revus chaque semaine" },
      { value: "Hebdo", label: "Reporting par segment : ouvertures, réponses, RDV" },
    ],

    pillars: [
      {
        title: "Ciblage Laser B2B",
        description:
          "Sourcing décideurs par secteur d'activité, taille entreprise, technologie utilisée et signaux d'achat.",
      },
      {
        title: "Personnalisation IA",
        description:
          "Variables dynamiques et copywriting adaptatif pour chaque prospect via Sales Intelligence avancée.",
      },
      {
        title: "Délivrabilité Premium",
        description:
          "Warm-up domaines, rotation IP, monitoring SMTP quotidien pour maximiser l'inbox placement.",
      },
      {
        title: "Analytics Temps Réel",
        description:
          "KPIs transparents : taux ouverture, clics, réponses positives et opportunités commerciales générées.",
      },
    ],

    qualities: [
      { label: "Scalable", desc: "Croissance illimitée" },
      { label: "Précis", desc: "Ciblage ABM" },
      { label: "Direct", desc: "Contact décideurs" },
      { label: "Mesuré", desc: "Indicateurs suivis chaque semaine" },
    ],

    metricLabels: {
      open: "Ouverture",
      response: "Réponse",
      accept: "Acceptation",
      conversion: "Conversion",
      deal: "Panier moyen",
    },

    channels: [
      {
        title: "Cold Emailing 2.0",
        subtitle: "Prospection Email Automatisée",
        desc: "Dépassez la simple prospection par email. Nous créons des campagnes d'emailing de masse personnalisées avec un copywriting persuasif qui génère des réponses et des rendez-vous qualifiés.",
        points: [
          "Spintax & Variables dynamiques personnalisées",
          "Séquences de relances automatiques intelligentes",
          "Tracking premium et optimisation anti-spam",
          "A/B testing objets et contenus",
        ],
        tracked: ["open", "response"],
      },
      {
        title: "LinkedIn Automation",
        subtitle: "Social Selling B2B",
        desc: "Transformez LinkedIn en machine de prospection commerciale. Séquences InMail ciblées, connection requests personnalisées et nurturing automatisé pour engager vos prospects B2B.",
        points: [
          "Optimisation profil Sales Navigator",
          "Sourcing décideurs Sales Navigator",
          "Séquences multi-touchpoints synchronisées",
          "Social Selling Score optimization",
        ],
        tracked: ["accept", "response"],
      },
      {
        title: "Account-Based Marketing",
        subtitle: "Stratégie ABM Premium",
        desc: "Le service premium pour les cycles de vente complexes. Nous ciblons spécifiquement vos comptes stratégiques avec du contenu personnalisé et un suivi multi-canal orchestré.",
        points: [
          "IP-Tracking & Retargeting publicitaire",
          "Contenu personnalisé par compte cible",
          "Alignement Marketing-Sales parfait",
          "Intent data & buying signals",
        ],
        tracked: ["conversion", "deal"],
      },
    ],

    commitments: [
      { title: "Cadrage d'abord", desc: "Deux semaines avant le premier envoi" },
      { title: "Conformité RGPD", desc: "Désinscription simple, oppositions appliquées immédiatement" },
      { title: "Objectifs écrits", desc: "Fixés au cadrage, revus chaque semaine" },
      { title: "Reporting hebdomadaire", desc: "Par segment : réponses et rendez-vous" },
    ],

    phases: [
      {
        title: "Cadrage et ICP",
        description:
          "Nous définissons votre profil de client idéal à partir de vos affaires signées, pas d'un persona théorique : secteurs qui achètent vite, tailles d'entreprise où votre offre passe, fonctions qui décident réellement du budget.",
      },
      {
        title: "Construction du fichier",
        description:
          "Sourcing des comptes et des décideurs, vérification des adresses, enrichissement par signaux d'achat. Un fichier de 500 contacts justes vaut mieux que 5 000 approximatifs : la délivrabilité se joue ici.",
      },
      {
        title: "Séquences et lancement",
        description:
          "Rédaction des messages par segment, warm-up des domaines d'envoi, paramétrage des relances. Les campagnes sont actives sous 7 jours une fois le ciblage et les messages validés avec vous.",
      },
      {
        title: "Pilotage et itération",
        description:
          "Revue hebdomadaire des taux de réponse par segment et par message. Ce qui ne convertit pas est réécrit ou coupé ; les rendez-vous qualifiés partent directement dans l'agenda de vos commerciaux.",
      },
    ],

    complements: [
      {
        href: "/services/prospection-commerciale-externalisee",
        title: "Prospection commerciale externalisée",
        description: "Quand le besoin porte sur l'équipe, pas sur le canal.",
      },
      {
        href: "/services/fichier-prospection-b2b",
        title: "Fichier de prospection B2B qualifié",
        description: "Si le ciblage est le point faible.",
      },
      {
        href: "/services/campagnes-email-sms-b2b",
        title: "Campagnes email et SMS B2B",
        description: "Pour industrialiser le multicanal.",
      },
      {
        href: "/services/qualification-leads-b2b",
        title: "Qualification de leads B2B",
        description: "Quand les leads arrivent mais ne convertissent pas.",
      },
      {
        href: "/services/prise-rendez-vous-b2b",
        title: "Prise de rendez-vous B2B qualifiés",
        description: "Pour remplir l'agenda de vos commerciaux.",
      },
    ],

    faq: OUTBOUND_FAQ,
    heroTitle: "Agence outbound B2B : des rendez-vous avec vos décideurs",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Prospection commerciale", href: "/services/commercial" },
      { label: "Agence outbound B2B", href: "/services/outbound-marketing-b2b" },
    ],
    heroIntro: (
      <p>
        Passez de l&apos;attente passive à la{" "}
        <strong>conquête systématique</strong>. Nous combinons{" "}
        <strong>Sales Intelligence</strong>, automatisation marketing
        avancée, <strong>Account-Based Marketing (ABM)</strong> et
        copywriting persuasif pour remplir votre pipeline de{" "}
        <strong>leads B2B qualifiés</strong>, suivis contact par contact.
      </p>
    ),
    heroMeta: "Conforme RGPD · Cadrage en deux semaines · Sans engagement",
    imageAlt: "L'équipe de prospection commerciale de Suzali Conseil dans ses bureaux",
    primaryAction: "Lancer ma stratégie outbound",
    channelsAction: "Explorer nos leviers",
    methodTitle: "L'Outbound Marketing B2B : La Prospection Commerciale Intelligente",
    methodText: (
      <>
        Le <strong>marketing entrant (inbound)</strong> est saturé. Pour
        dominer votre marché, vous devez maîtriser l&apos;
        <strong>outbound marketing</strong> : ciblage précis via{" "}
        <strong>Account-Based Marketing (ABM)</strong>, prospection
        multi-canal synchronisée et messages hyper-personnalisés grâce à
        la <strong>Sales Intelligence</strong>.
      </>
    ),
    channelsTitle: "Nos Canaux d'Activation Outbound Marketing",
    channelsIntro: (
      <>
        Nous déployons les meilleurs leviers de{" "}
        <strong className="font-semibold text-[#F7FAF8]">Growth Hacking B2B</strong> et de{" "}
        <strong className="font-semibold text-[#F7FAF8]">prospection digitale</strong> pour créer un
        système d&apos;acquisition client prévisible et scalable.
      </>
    ),
    trackedWeekly: "Suivi chaque semaine :",
    missionTitle: "Comment se déroule une mission outbound",
    missionIntro:
      "La plupart des campagnes outbound échouent avant le premier envoi, sur un ciblage trop large ou un message écrit pour l'émetteur plutôt que pour le lecteur. Notre déroulé consacre donc les deux premières semaines au cadrage, pas à l'envoi.",
    audienceTitle: "À qui s'adresse l'outbound",
    audienceText: (
      <>
        <p>
          L&apos;outbound fonctionne quand votre marché est identifiable :
          un nombre fini d&apos;entreprises que vous savez nommer, un
          décideur repérable, un panier moyen qui justifie le coût d&apos;un
          contact direct. C&apos;est le cas des éditeurs de logiciels B2B,
          des ESN, des cabinets de conseil, des industriels et des
          prestataires de services aux entreprises.
        </p>
        <p>
          Il est en revanche le mauvais outil pour un produit à faible
          panier vendu à un marché de masse : le coût par contact ne se
          rentabilise pas. Nous vous le dirons pendant l&apos;audit plutôt
          qu&apos;au troisième mois de campagne.
        </p>
      </>
    ),
    complementsTitle: "Prestations complémentaires",
    complementsIntro: (
      <>
        L&apos;outbound se combine souvent avec d&apos;autres briques de
        notre accompagnement commercial, selon l&apos;étape où votre
        pipeline se bloque :
      </>
    ),
    faqTitle: "Ce qu'on nous demande le plus souvent",
    closingTitle: "Passez de l'attente à la prospection active",
    closingIntro: (
      <>
        Audit gratuit de votre stratégie outbound actuelle + Plan
        d&apos;action personnalisé : cible, messages, canaux et rythme
        d&apos;envoi.
        <span className="mt-5 block font-mono text-[0.8rem] leading-relaxed text-[#B9CBC4]">
          Accompagnement sur mesure · Reporting hebdomadaire · Sans engagement
        </span>
      </>
    ),
    closingPrimary: "Démarrer mon audit outbound gratuit",
  },
  en: {
    figures: [
      { value: "2 weeks", label: "Of scoping before the first send" },
      { value: "4 channels", label: "Email, LinkedIn, phone and SMS in one sequence" },
      { value: "Written", label: "Goals set at kickoff, reviewed every week" },
      { value: "Weekly", label: "Reporting by segment: opens, replies, meetings" },
    ],

    pillars: [
      {
        title: "Laser-Focused B2B Targeting",
        description:
          "Decision-makers sourced by industry, company size, technology in use and buying signals.",
      },
      {
        title: "AI Personalization",
        description:
          "Dynamic variables and adaptive copywriting for each prospect through advanced Sales Intelligence.",
      },
      {
        title: "Premium Deliverability",
        description:
          "Domain warm-up, IP rotation and daily SMTP monitoring to maximize inbox placement.",
      },
      {
        title: "Real-Time Analytics",
        description:
          "Transparent KPIs: open rate, clicks, positive replies and sales opportunities generated.",
      },
    ],

    qualities: [
      { label: "Scalable", desc: "Unlimited growth" },
      { label: "Precise", desc: "ABM targeting" },
      { label: "Direct", desc: "Contact with decision-makers" },
      { label: "Measured", desc: "Metrics tracked every week" },
    ],

    metricLabels: {
      open: "Opens",
      response: "Replies",
      accept: "Acceptance",
      conversion: "Conversion",
      deal: "Average deal size",
    },

    channels: [
      {
        title: "Cold Emailing 2.0",
        subtitle: "Automated Email Prospecting",
        desc: "Go beyond simple email prospecting. We build personalized email campaigns at scale, with persuasive copywriting that generates replies and qualified meetings.",
        points: [
          "Spintax & personalized dynamic variables",
          "Smart automated follow-up sequences",
          "Premium tracking and anti-spam optimization",
          "A/B testing of subject lines and content",
        ],
        tracked: ["open", "response"],
      },
      {
        title: "LinkedIn Automation",
        subtitle: "B2B Social Selling",
        desc: "Turn LinkedIn into a sales prospecting machine. Targeted InMail sequences, personalized connection requests and automated nurturing to engage your B2B prospects.",
        points: [
          "Sales Navigator profile optimization",
          "Decision-maker sourcing with Sales Navigator",
          "Synchronized multi-touchpoint sequences",
          "Social Selling Score optimization",
        ],
        tracked: ["accept", "response"],
      },
      {
        title: "Account-Based Marketing",
        subtitle: "Premium ABM Strategy",
        desc: "The premium service for complex sales cycles. We specifically target your strategic accounts with personalized content and orchestrated multichannel follow-up.",
        points: [
          "IP tracking & ad retargeting",
          "Content personalized for each target account",
          "Seamless marketing-sales alignment",
          "Intent data & buying signals",
        ],
        tracked: ["conversion", "deal"],
      },
    ],

    commitments: [
      { title: "Scoping first", desc: "Two weeks before the first send" },
      { title: "GDPR compliance", desc: "Simple unsubscribe, opt-outs applied immediately" },
      { title: "Written goals", desc: "Set at kickoff, reviewed every week" },
      { title: "Weekly reporting", desc: "By segment: replies and meetings" },
    ],

    phases: [
      {
        title: "Scoping and ICP",
        description:
          "We define your ideal customer profile from your signed deals, not from a theoretical persona: industries that buy quickly, company sizes where your offer lands, roles that really control the budget.",
      },
      {
        title: "Building the database",
        description:
          "Sourcing of accounts and decision-makers, address verification, enrichment with buying signals. A database of 500 accurate contacts is worth more than 5,000 approximate ones: deliverability is decided here.",
      },
      {
        title: "Sequences and launch",
        description:
          "Messages written for each segment, warm-up of sending domains, follow-up settings. Campaigns are live within 7 days once the targeting and messages are approved with you.",
      },
      {
        title: "Management and iteration",
        description:
          "Weekly review of reply rates by segment and by message. What does not convert is rewritten or cut; qualified meetings go straight into your sales reps' calendars.",
      },
    ],

    complements: [
      {
        href: "/en/services/outsourced-sales-prospecting",
        title: "Outsourced sales prospecting",
        description: "When the need is about the team, not the channel.",
      },
      {
        href: "/en/services/b2b-prospect-database",
        title: "Qualified B2B prospect database",
        description: "If targeting is the weak point.",
      },
      {
        href: "/en/services/b2b-email-sms-campaigns",
        title: "B2B email and SMS campaigns",
        description: "To industrialize multichannel outreach.",
      },
      {
        href: "/en/services/b2b-lead-qualification",
        title: "B2B lead qualification",
        description: "When leads come in but do not convert.",
      },
      {
        href: "/en/services/b2b-appointment-setting",
        title: "B2B appointment setting with qualified meetings",
        description: "To fill your sales reps' calendars.",
      },
    ],

    faq: OUTBOUND_FAQ_EN,
    heroTitle: "B2B outbound agency: meetings with your decision-makers",
    breadcrumbs: [
      { label: "Services", href: "/en/services" },
      { label: "Sales prospecting", href: "/en/services/sales" },
      { label: "B2B outbound agency", href: "/en/services/b2b-outbound-marketing" },
    ],
    heroIntro: (
      <p>
        Move from passive waiting to{" "}
        <strong>systematic conquest</strong>. We combine{" "}
        <strong>Sales Intelligence</strong>, advanced marketing
        automation, <strong>Account-Based Marketing (ABM)</strong> and
        persuasive copywriting to fill your pipeline with{" "}
        <strong>qualified B2B leads</strong>, followed up contact by contact.
      </p>
    ),
    heroMeta: "GDPR compliant · Two-week scoping · No commitment",
    imageAlt: "The Suzali Conseil sales prospecting team in its offices",
    primaryAction: "Launch my outbound strategy",
    channelsAction: "Explore our levers",
    methodTitle: "B2B Outbound Marketing: Smart Sales Prospecting",
    methodText: (
      <>
        <strong>Inbound marketing</strong> is saturated. To
        lead your market, you need to master{" "}
        <strong>outbound marketing</strong>: precise targeting through{" "}
        <strong>Account-Based Marketing (ABM)</strong>, synchronized
        multichannel prospecting and hyper-personalized messages powered by{" "}
        <strong>Sales Intelligence</strong>.
      </>
    ),
    channelsTitle: "Our Outbound Marketing Activation Channels",
    channelsIntro: (
      <>
        We deploy the best{" "}
        <strong className="font-semibold text-[#F7FAF8]">B2B Growth Hacking</strong> and{" "}
        <strong className="font-semibold text-[#F7FAF8]">digital prospecting</strong> levers to build a
        predictable, scalable customer acquisition system.
      </>
    ),
    trackedWeekly: "Tracked every week:",
    missionTitle: "How an outbound engagement unfolds",
    missionIntro:
      "Most outbound campaigns fail before the first send, because the targeting is too broad or the message is written for the sender rather than the reader. That is why our process devotes the first two weeks to scoping, not sending.",
    audienceTitle: "Who outbound is for",
    audienceText: (
      <>
        <p>
          Outbound works when your market is identifiable:
          a finite number of companies you can name, a
          decision-maker you can find, an average deal size that justifies the cost of
          direct contact. That is the case for B2B software vendors,
          IT services firms, consulting firms, manufacturers and
          business service providers.
        </p>
        <p>
          It is, however, the wrong tool for a low-ticket
          product sold to a mass market: the cost per contact does not
          pay off. We will tell you so during the audit rather
          than in the third month of the campaign.
        </p>
      </>
    ),
    complementsTitle: "Complementary services",
    complementsIntro: (
      <>
        Outbound is often combined with other building blocks of
        our sales support, depending on the stage where your
        pipeline gets stuck:
      </>
    ),
    faqTitle: "What we are asked most often",
    closingTitle: "Move from waiting to active prospecting",
    closingIntro: (
      <>
        Free audit of your current outbound strategy + a personalized action
        plan: target, messages, channels and sending
        pace.
        <span className="mt-5 block font-mono text-[0.8rem] leading-relaxed text-[#B9CBC4]">
          Tailored support · Weekly reporting · No commitment
        </span>
      </>
    ),
    closingPrimary: "Start my free outbound audit",
  },
};

export default function OutboundClient() {
  const locale = useLocale();
  const t = pick(COPY, locale);

  return (
    <div className="min-h-screen bg-[#F6F7F4] text-[#0D332B]">
      <PageHero
        title={t.heroTitle}
        breadcrumbs={t.breadcrumbs}
        intro={t.heroIntro}
        meta={t.heroMeta}
        image="/images/equipeprospection.png"
        imageAlt={t.imageAlt}
        imagePosition="center 42%"
        actions={
          <>
            <MagneticButton href={localizedPath("/contact", locale)} variant="primary" className="w-full whitespace-nowrap sm:w-auto">
              {t.primaryAction}
            </MagneticButton>
            <MagneticButton href="#canaux" variant="outline-light" className="w-full whitespace-nowrap sm:w-auto">
              {t.channelsAction}
            </MagneticButton>
          </>
        }
      />

      <FigureStrip items={t.figures} />

      {/* L'outbound, la méthode */}
      <section className="bg-[#F6F7F4] py-24 md:py-32">
        <div className={`${CONTAINER} grid gap-14 lg:grid-cols-12 lg:gap-16`}>
          <div className="lg:col-span-5">
            <SectionHead
              size="md"
              title={t.methodTitle}
            />
            <Reveal
              as="p"
              delay={140}
              className="mt-6 max-w-[58ch] text-lg leading-relaxed text-[#4E605B] [&_strong]:font-semibold [&_strong]:text-[#0D332B]"
            >
              {t.methodText}
            </Reveal>

            <Reveal delay={220} as="dl" className="mt-10 grid grid-cols-2 border-t border-[#0D332B]/14">
              {t.qualities.map((q, i) => (
                <div
                  key={q.label}
                  className={`border-b border-[#0D332B]/14 py-5 ${i % 2 === 1 ? "border-l pl-5" : "pr-5"}`}
                >
                  <dt className="font-heading text-[1.3rem] font-semibold tracking-[-0.03em] text-[#0D332B]">
                    {q.label}
                  </dt>
                  <dd className="mt-1 text-sm text-[#4E605B]">{q.desc}</dd>
                </div>
              ))}
            </Reveal>
          </div>

          <LedgerList items={t.pillars} className="lg:col-span-7 lg:mt-3" />
        </div>
      </section>

      {/* Canaux */}
      <section id="canaux" className="scroll-mt-24 bg-[#0D332B] py-24 text-[#F7FAF8] md:py-32">
        <div className={CONTAINER}>
          <SectionHead
            tone="ink"
            className="max-w-4xl"
            title={t.channelsTitle}
            intro={t.channelsIntro}
          />

          <ul className="mt-14 border-t border-white/12 md:mt-20">
            {t.channels.map((canal, i) => (
              <Reveal
                as="li"
                key={canal.title}
                delay={i * 80}
                className="grid gap-8 border-b border-white/12 py-10 md:py-14 lg:grid-cols-12 lg:gap-16"
              >
                <div className="lg:col-span-6">
                  <h3 className="font-heading text-[clamp(1.6rem,2.6vw,2.4rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-[#F7FAF8]">
                    {canal.title}
                  </h3>
                  <p className="mt-2 text-base text-[#B9CBC4]">{canal.subtitle}</p>
                  <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-[#CFDDD7] md:text-lg">
                    {canal.desc}
                  </p>
                  <p className="mt-6 font-mono text-[0.78rem] text-[#B9CBC4]">
                    {t.trackedWeekly}{" "}
                    {canal.tracked
                      .map((key) => t.metricLabels[key])
                      .join(" · ")}
                  </p>
                </div>
                <ul className="border-t border-white/12 lg:col-span-6 lg:mt-2">
                  {canal.points.map((p) => (
                    <li key={p} className="flex items-start gap-3.5 border-b border-white/12 py-4">
                      <Check size={17} strokeWidth={2.75} aria-hidden="true" className="mt-1 shrink-0 text-[#B0FF5B]" />
                      <span className="text-base leading-relaxed text-[#E4ECE8]">{p}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>

          <dl className="mt-14 grid grid-cols-1 gap-y-8 sm:grid-cols-2 md:mt-20 lg:grid-cols-4">
            {t.commitments.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 70}
                className="border-t border-white/12 pt-5 sm:pr-6"
              >
                <dt className="text-base font-semibold tracking-[-0.015em] text-[#F7FAF8]">{item.title}</dt>
                <dd className="mt-1.5 text-sm text-[#B9CBC4]">{item.desc}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Déroulé d'une mission — contenu de fond : la page plafonnait à 654 mots
          sur « agence outbound » (85 impressions, position 41,35). */}
      <MethodSection
        ground="bg-[#F6F7F4]"
        title={t.missionTitle}
        intro={t.missionIntro}
        steps={t.phases}
      />

      {/* À qui s'adresse l'outbound + prestations complémentaires */}
      <section className="border-t border-[#0D332B]/10 bg-[#FCFDFC] py-24 md:py-32">
        <div className={CONTAINER}>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <SectionHead size="md" className="lg:col-span-5" title={t.audienceTitle} />
            <Reveal delay={140} className="max-w-[62ch] space-y-5 text-lg leading-relaxed text-[#4E605B] lg:col-span-7 lg:pt-3">
              {t.audienceText}
            </Reveal>
          </div>

          <div className="mt-20 md:mt-28">
            <h3 className="font-heading text-[1.4rem] font-semibold tracking-[-0.03em] text-[#0D332B] md:text-[1.6rem]">
              {t.complementsTitle}
            </h3>
            <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-[#4E605B] md:text-[17px]">
              {t.complementsIntro}
            </p>
            <LedgerList items={t.complements} className="mt-8" />
          </div>
        </div>
      </section>

      {/* FAQ — le JSON-LD FAQPage correspondant est émis côté serveur dans
          src/app/services/outbound-marketing-b2b/page.jsx, à partir du même
          tableau OUTBOUND_FAQ : FaqList n'en émet donc pas un second. */}
      <FaqList title={t.faqTitle} jsonLd={false} items={t.faq} locale={locale} />

      <ClosingCta
        title={t.closingTitle}
        intro={t.closingIntro}
        primary={{ label: t.closingPrimary, href: localizedPath("/contact", locale) }}
      />
    </div>
  );
}
