"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { useBooking } from "../../context/BookingContext";
import MagneticButton from "../ui/MagneticButton";
import {
  ClosingCta,
  FaqList,
  LedgerList,
  Marker,
  PageHero,
  Reveal,
  SectionHead,
  MethodRail,
} from "../kit";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { localizedPath } from "@/lib/i18n/routes";
import { pick } from "@/lib/i18n/pick";

/* Inline links on paper: ink text, lime underline (actionable), ink on hover. */
const INLINE_LINK =
  "font-semibold text-[#0D332B] underline decoration-[#B0FF5B] decoration-[3px] underline-offset-4 transition-colors hover:decoration-[#0D332B]";

const en = (frPath) => localizedPath(frPath, "en");

const COPY = {
  fr: {
    goals: [
      {
        title: "Générer des opportunités",
        description: "Ciblage, données et campagnes multicanales.",
        href: "/services/generation-leads-b2b",
      },
      {
        title: "Obtenir des rendez-vous",
        description: "Prospection, qualification et prise d'agenda.",
        href: "/services/prise-rendez-vous-b2b",
      },
      {
        title: "Renforcer votre présence digitale",
        description: "Stratégie, marque, acquisition et expérience.",
        href: "/services/digital/strategie-digitale",
      },
      {
        title: "Automatiser vos opérations",
        description: "Outils, CRM et workflows adaptés à vos équipes.",
        href: "/services/digital/developpement-automatisation",
      },
    ],
    commercialGroups: [
      {
        title: "Construire le pipeline",
        description:
          "Nous définissons les bons comptes, les bons interlocuteurs et les séquences capables d'ouvrir la conversation.",
        links: [
          [
            "Prospection commerciale externalisée",
            "/services/prospection-commerciale-externalisee",
          ],
          ["Génération de leads B2B", "/services/generation-leads-b2b"],
          ["Agence de génération de leads à Paris", "/services/agence-generation-de-leads-paris"],
          ["Fichier de prospection B2B", "/services/fichier-prospection-b2b"],
        ],
      },
      {
        title: "Transformer l'intérêt en rendez-vous",
        description:
          "Nos équipes contactent, qualifient et préparent chaque échange pour que vos commerciaux se concentrent sur la vente.",
        links: [
          ["Téléprospection B2B", "/services/teleprospection-b2b"],
          ["Prise de rendez-vous B2B", "/services/prise-rendez-vous-b2b"],
          ["Qualification de leads B2B", "/services/qualification-leads-b2b"],
        ],
      },
      {
        title: "Déployer à plus grande échelle",
        description:
          "Nous combinons canaux, outils et ressources commerciales pour accélérer sans alourdir votre structure interne.",
        links: [
          ["Outbound marketing B2B", "/services/outbound-marketing-b2b"],
          ["Marketing B2B externalisé", "/services/marketing-b2b-externalise"],
          ["Campagnes email et SMS B2B", "/services/campagnes-email-sms-b2b"],
          ["Force de vente en marque blanche", "/services/vente-marque-blanche"],
        ],
      },
    ],
    digitalServices: [
      {
        title: "Stratégie digitale",
        description:
          "Prioriser les canaux, les messages et les investissements autour d'objectifs business clairs.",
        href: "/services/digital/strategie-digitale",
      },
      {
        title: "Sites web et e-commerce",
        description:
          "Concevoir des expériences rapides, accessibles et pensées pour guider chaque visiteur vers l'action.",
        href: "/services/digital/sites-web-ecommerce",
      },
      {
        title: "SEO et acquisition",
        description:
          "Créer une acquisition durable avec le référencement naturel, le contenu et les campagnes payantes.",
        href: "/services/digital/seo-acquisition",
      },
      {
        title: "Branding et identité",
        description:
          "Clarifier votre positionnement et bâtir une identité cohérente sur tous les points de contact.",
        href: "/services/digital/branding-identite",
      },
      {
        title: "Développement et automatisation",
        description:
          "Connecter vos outils, automatiser les tâches répétitives et créer les applications qui manquent à vos opérations.",
        href: "/services/digital/developpement-automatisation",
      },
    ],
    method: [
      {
        title: "Cadrer le besoin",
        description:
          "Nous partons de votre objectif, de vos contraintes et de ce qui existe déjà avant de proposer une solution.",
      },
      {
        title: "Composer la bonne équipe",
        description:
          "Stratégie, prospection, design ou développement : les expertises sont réunies selon la mission, pas selon un catalogue figé.",
      },
      {
        title: "Déployer rapidement",
        description:
          "Un premier périmètre concret permet de tester les messages, les canaux ou le produit sans immobiliser votre organisation.",
      },
      {
        title: "Piloter et améliorer",
        description:
          "Vous gardez une vue claire sur les actions, les retours terrain et les prochaines décisions à prendre.",
      },
    ],
    valuePoints: [
      "Un interlocuteur qui comprend l'ensemble du parcours",
      "Des spécialistes mobilisés selon le besoin réel",
      "Des livrables et un pilotage partagés avec vos équipes",
    ],
    // answerText : la réponse en texte brut pour le JSON-LD FAQPage, identique à
    // la réponse affichée (liens mis à part).
    faq: [
      {
        question: "Par quel service commencer si le besoin touche plusieurs sujets ?",
        answerText:
          "Commencez par un échange de cadrage. Nous pouvons ensuite associer le pôle commercial et le conseil en stratégie digitale autour d'un même plan d'action.",
        answer: (
          <p>
            Commencez par un échange de cadrage. Nous pouvons ensuite associer le{" "}
            <Link href="/services/commercial" className={INLINE_LINK}>
              pôle commercial
            </Link>{" "}
            et le{" "}
            <Link href="/services/digital/strategie-digitale" className={INLINE_LINK}>
              conseil en stratégie digitale
            </Link>{" "}
            autour d&apos;un même plan d&apos;action.
          </p>
        ),
      },
      {
        question: "Pouvez-vous prendre en charge l'exécution ?",
        answerText:
          "Oui. Nous pouvons opérer votre prospection externalisée, renforcer votre force de vente ou livrer un dispositif digital complet.",
        answer: (
          <p>
            Oui. Nous pouvons opérer votre{" "}
            <Link href="/services/prospection-commerciale-externalisee" className={INLINE_LINK}>
              prospection externalisée
            </Link>
            , renforcer votre force de vente ou livrer un dispositif digital complet.
          </p>
        ),
      },
      {
        question: "Comment suivons-nous l'avancement ?",
        answerText:
          "Le rythme, les livrables et les indicateurs sont définis au démarrage. Vous disposez ensuite de points réguliers et d'une vue partagée sur les actions en cours.",
        answer: (
          <p>
            Le rythme, les livrables et les indicateurs sont définis au démarrage. Vous
            disposez ensuite de points réguliers et d&apos;une vue partagée sur les
            actions en cours.
          </p>
        ),
      },
      {
        question: "Intervenez-vous aussi sur une mission ponctuelle ?",
        answerText:
          "Oui. Audit, landing page, fichier qualifié, campagne ou automatisation peuvent être engagés séparément. La page Offres et tarifs présente les principaux formats.",
        answer: (
          <p>
            Oui. Audit, landing page, fichier qualifié, campagne ou automatisation
            peuvent être engagés séparément. La page{" "}
            <Link href="/offres" className={INLINE_LINK}>
              Offres et tarifs
            </Link>{" "}
            présente les principaux formats.
          </p>
        ),
      },
      {
        question: "Où voir des missions déjà réalisées ?",
        answerText:
          "Nos études de cas détaillent le contexte, la démarche et les livrables de missions commerciales, digitales et mixtes.",
        answer: (
          <p>
            Nos{" "}
            <Link href="/etudes-de-cas" className={INLINE_LINK}>
              études de cas
            </Link>{" "}
            détaillent le contexte, la démarche et les livrables de missions
            commerciales, digitales et mixtes.
          </p>
        ),
      },
    ],
    heroTitle: "Services B2B : prospection commerciale et digital",
    heroIntro:
      "Nous alignons acquisition, vente, expérience et outils pour transformer vos objectifs B2B en actions pilotables.",
    crumb: { label: "Services", href: "/services" },
    bookCall: "Planifier un appel",
    seeOffers: "Voir les offres",
    heroAlt: "Composition architecturale représentant deux expertises qui convergent vers une trajectoire commune",
    heroCaption: "Deux expertises coordonnées autour d'un même objectif.",
    goalTitle: "Quel résultat cherchez-vous en priorité ?",
    commercialTitle: "Faire avancer votre pipeline",
    commercialIntro:
      "Du ciblage au rendez-vous qualifié, notre pôle commercial prend en charge tout ou partie de votre prospection B2B.",
    commercialCta: "Explorer le pôle commercial",
    caseAlt: "Interface du parcours de réservation réalisé pour Investissement Locatif",
    caseTitle: "Une mission, plusieurs expertises",
    caseIntro:
      "Pour Investissement Locatif, nous avons relié la téléprospection à un parcours de réservation en ligne. Le discours commercial et l'expérience digitale ont été conçus comme un seul parcours.",
    caseCta: "Voir les études de cas",
    digitalTitle: (
      <>
        Construire un digital <Marker>utile</Marker>
      </>
    ),
    digitalIntro:
      "Nous concevons les stratégies, identités, contenus et outils qui rendent votre acquisition plus lisible et vos opérations plus fluides.",
    digitalCta: "Explorer le pôle digital",
    methodTitle: "De la première question au déploiement",
    methodIntro: (
      <>
        Notre méthode reste simple : comprendre, réunir les bonnes
        compétences, agir puis apprendre du terrain. Vous pouvez aussi
        consulter nos{" "}
        <Link href="/offres" className={INLINE_LINK}>
          offres
        </Link>{" "}
        ou rencontrer{" "}
        <Link href="/equipe" className={INLINE_LINK}>
          l&apos;équipe Suzali
        </Link>
        .
      </>
    ),
    faqIntro:
      "Vous hésitez entre plusieurs accompagnements ? Ces réponses vous aideront à choisir un premier point d'entrée.",
    closingTitle: "Quel levier faut-il activer en premier ?",
    closingIntro:
      "En 30 minutes, nous clarifions le besoin, les priorités et le format d'accompagnement le plus pertinent.",
  },
  en: {
    goals: [
      {
        title: "Generate opportunities",
        description: "Targeting, data and multichannel campaigns.",
        href: en("/services/generation-leads-b2b"),
      },
      {
        title: "Get meetings",
        description: "Prospecting, qualification and calendar booking.",
        href: en("/services/prise-rendez-vous-b2b"),
      },
      {
        title: "Strengthen your digital presence",
        description: "Strategy, brand, acquisition and experience.",
        href: en("/services/digital/strategie-digitale"),
      },
      {
        title: "Automate your operations",
        description: "Tools, CRM and workflows tailored to your teams.",
        href: en("/services/digital/developpement-automatisation"),
      },
    ],
    commercialGroups: [
      {
        title: "Build the pipeline",
        description:
          "We define the right accounts, the right contacts and the sequences that can open the conversation.",
        links: [
          ["Outsourced sales prospecting", en("/services/prospection-commerciale-externalisee")],
          ["B2B lead generation", en("/services/generation-leads-b2b")],
          ["Lead generation agency in Paris", en("/services/agence-generation-de-leads-paris")],
          ["B2B prospect database", en("/services/fichier-prospection-b2b")],
        ],
      },
      {
        title: "Turn interest into meetings",
        description:
          "Our teams contact, qualify and prepare each conversation so your sales reps can focus on selling.",
        links: [
          ["B2B telemarketing", en("/services/teleprospection-b2b")],
          ["B2B appointment setting", en("/services/prise-rendez-vous-b2b")],
          ["B2B lead qualification", en("/services/qualification-leads-b2b")],
        ],
      },
      {
        title: "Scale up",
        description:
          "We combine channels, tools and sales resources to accelerate without weighing down your in-house structure.",
        links: [
          ["B2B outbound marketing", en("/services/outbound-marketing-b2b")],
          ["Outsourced B2B marketing", en("/services/marketing-b2b-externalise")],
          ["B2B email and SMS campaigns", en("/services/campagnes-email-sms-b2b")],
          ["White-label sales force", en("/services/vente-marque-blanche")],
        ],
      },
    ],
    digitalServices: [
      {
        title: "Digital strategy",
        description:
          "Prioritize channels, messages and investments around clear business goals.",
        href: en("/services/digital/strategie-digitale"),
      },
      {
        title: "Websites and e-commerce",
        description:
          "Design fast, accessible experiences built to guide every visitor toward action.",
        href: en("/services/digital/sites-web-ecommerce"),
      },
      {
        title: "SEO and acquisition",
        description:
          "Build lasting acquisition through SEO, content and paid campaigns.",
        href: en("/services/digital/seo-acquisition"),
      },
      {
        title: "Branding and identity",
        description:
          "Clarify your positioning and build a consistent identity across every touchpoint.",
        href: en("/services/digital/branding-identite"),
      },
      {
        title: "Development and automation",
        description:
          "Connect your tools, automate repetitive tasks and build the applications your operations are missing.",
        href: en("/services/digital/developpement-automatisation"),
      },
    ],
    method: [
      {
        title: "Scope the need",
        description:
          "We start from your goal, your constraints and what already exists before proposing a solution.",
      },
      {
        title: "Put the right team together",
        description:
          "Strategy, prospecting, design or development: expertise is brought together to fit the engagement, not a fixed catalogue.",
      },
      {
        title: "Deploy quickly",
        description:
          "A first concrete scope lets you test messages, channels or the product without tying up your organization.",
      },
      {
        title: "Manage and improve",
        description:
          "You keep a clear view of the actions, field feedback and the next decisions to make.",
      },
    ],
    valuePoints: [
      "One point of contact who understands the whole journey",
      "Specialists brought in according to the actual need",
      "Deliverables and management shared with your teams",
    ],
    faq: [
      {
        question: "Which service should I start with if my need covers several areas?",
        answerText:
          "Start with a scoping conversation. We can then bring together the sales pole and digital strategy consulting around a single action plan.",
        answer: (
          <p>
            Start with a scoping conversation. We can then bring together the{" "}
            <Link href={en("/services/commercial")} className={INLINE_LINK}>
              sales pole
            </Link>{" "}
            and{" "}
            <Link href={en("/services/digital/strategie-digitale")} className={INLINE_LINK}>
              digital strategy consulting
            </Link>{" "}
            around a single action plan.
          </p>
        ),
      },
      {
        question: "Can you handle the execution?",
        answerText:
          "Yes. We can run your outsourced prospecting, strengthen your sales force or deliver a complete digital setup.",
        answer: (
          <p>
            Yes. We can run your{" "}
            <Link href={en("/services/prospection-commerciale-externalisee")} className={INLINE_LINK}>
              outsourced prospecting
            </Link>
            , strengthen your sales force or deliver a complete digital setup.
          </p>
        ),
      },
      {
        question: "How do we track progress?",
        answerText:
          "The pace, deliverables and KPIs are defined at the start. You then have regular check-ins and a shared view of the actions in progress.",
        answer: (
          <p>
            The pace, deliverables and KPIs are defined at the start. You then have regular check-ins and a
            shared view of the actions in progress.
          </p>
        ),
      },
      {
        question: "Do you also take on one-off projects?",
        answerText:
          "Yes. An audit, a landing page, a qualified database, a campaign or an automation can be commissioned separately. The Offers and pricing page presents the main formats.",
        answer: (
          <p>
            Yes. An audit, a landing page, a qualified database, a campaign or an automation can be commissioned
            separately. The{" "}
            <Link href={en("/offres")} className={INLINE_LINK}>
              Offers and pricing
            </Link>{" "}
            page presents the main formats.
          </p>
        ),
      },
      {
        question: "Where can I see past engagements?",
        answerText:
          "Our case studies detail the context, approach and deliverables of sales, digital and combined engagements.",
        answer: (
          <p>
            Our{" "}
            <Link href={en("/etudes-de-cas")} className={INLINE_LINK}>
              case studies
            </Link>{" "}
            detail the context, approach and deliverables of sales, digital and combined engagements.
          </p>
        ),
      },
    ],
    heroTitle: "B2B services: sales prospecting and digital",
    heroIntro:
      "We align acquisition, sales, experience and tools to turn your B2B goals into actions you can manage.",
    crumb: { label: "Services", href: "/en/services" },
    bookCall: "Book a call",
    seeOffers: "View our offers",
    heroAlt: "Architectural composition representing two areas of expertise converging on a shared path",
    heroCaption: "Two areas of expertise coordinated around a single goal.",
    goalTitle: "Which result are you looking for first?",
    commercialTitle: "Move your pipeline forward",
    commercialIntro:
      "From targeting to the qualified meeting, our sales pole takes on all or part of your B2B prospecting.",
    commercialCta: "Explore the sales pole",
    caseAlt: "Interface of the booking journey built for Investissement Locatif",
    caseTitle: "One engagement, several areas of expertise",
    caseIntro:
      "For Investissement Locatif, we connected telemarketing to an online booking journey. The sales pitch and the digital experience were designed as a single journey.",
    caseCta: "See the case studies",
    digitalTitle: (
      <>
        Build <Marker>useful</Marker> digital
      </>
    ),
    digitalIntro:
      "We design the strategies, identities, content and tools that make your acquisition clearer and your operations smoother.",
    digitalCta: "Explore the digital pole",
    methodTitle: "From the first question to deployment",
    methodIntro: (
      <>
        Our method stays simple: understand, bring together the right skills, act, then learn from the field.
        You can also look at our{" "}
        <Link href={en("/offres")} className={INLINE_LINK}>
          offers
        </Link>{" "}
        or meet{" "}
        <Link href={en("/equipe")} className={INLINE_LINK}>
          the Suzali team
        </Link>
        .
      </>
    ),
    faqIntro:
      "Unsure which kind of support to choose? These answers will help you pick a first starting point.",
    closingTitle: "Which lever should you activate first?",
    closingIntro:
      "In 30 minutes, we clarify the need, the priorities and the most relevant support format.",
  },
};

export function ServicesHub() {
  const { openBooking } = useBooking();
  const locale = useLocale();
  const t = pick(COPY, locale);

  return (
    <div className="w-full overflow-x-clip bg-[#F6F7F4] text-[#0D332B]">
      <PageHero
        title={t.heroTitle}
        intro={t.heroIntro}
        breadcrumbs={[t.crumb]}
        actions={
          <>
            <MagneticButton onClick={openBooking} variant="primary" className="w-full whitespace-nowrap sm:w-auto">
              {t.bookCall}
            </MagneticButton>
            <MagneticButton href={localizedPath("/offres", locale)} variant="outline-light" className="w-full whitespace-nowrap sm:w-auto">
              {t.seeOffers}
            </MagneticButton>
          </>
        }
        image="/images/services-growth-system.webp"
        imageAlt={t.heroAlt}
        imageCaption={t.heroCaption}
      />

      {/* Goals: the four ways in, as ledger rows. */}
      <section aria-labelledby="goal-heading" className="bg-[#F6F7F4] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead
            size="md"
            className="max-w-4xl"
            title={<span id="goal-heading">{t.goalTitle}</span>}
          />
          <LedgerList items={t.goals} className="mt-12 md:mt-16" />
        </div>
      </section>

      {/* The commercial pole: the page's one ink chapter, as on the homepage. */}
      <section id="commercial" className="scroll-mt-24 bg-[#0D332B] py-24 text-[#F7FAF8] md:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="h-fit lg:sticky lg:top-32 lg:col-span-5">
            <SectionHead
              tone="ink"
              size="md"
              title={t.commercialTitle}
              intro={t.commercialIntro}
            />
            <Reveal delay={220} className="mt-10">
              <MagneticButton href={localizedPath("/services/commercial", locale)} variant="primary" className="w-full whitespace-nowrap sm:w-auto">
                {t.commercialCta}
              </MagneticButton>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            {t.commercialGroups.map((group, index) => (
              <Reveal
                key={group.title}
                delay={index * 90}
                className="border-t border-white/12 pb-12 pt-8 last:pb-0 md:pt-10"
              >
                <h3 className="font-heading text-[1.45rem] font-semibold leading-tight tracking-[-0.03em] text-[#F7FAF8] md:text-[1.75rem]">
                  {group.title}
                </h3>
                <p className="mt-3 max-w-[58ch] text-base leading-relaxed text-[#B9CBC4] md:text-[17px]">
                  {group.description}
                </p>
                <ul className="mt-7">
                  {group.links.map(([label, href]) => (
                    <li key={href}>
                      <Link
                        href={href}
                        className="ledger-row on-ink group flex min-h-12 items-center justify-between gap-4 border-t border-white/12 px-1 py-3.5 text-base font-semibold tracking-[-0.015em] text-[#F7FAF8] outline-none focus-visible:ring-2 focus-visible:ring-[#B0FF5B] md:text-[17px]"
                      >
                        {label}
                        <ArrowUpRight
                          size={18}
                          aria-hidden="true"
                          className="shrink-0 text-[#B0FF5B] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* One mission across both poles. */}
      <section id="cas-concret" className="scroll-mt-24 bg-[#FCFDFC] py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <Reveal variant="focus" className="lg:col-span-7">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] bg-[#1A4D43] shadow-[0_50px_90px_-40px_rgba(13,51,43,0.35)]">
              <Image
                src="/projects/investissementLocatif.png"
                alt={t.caseAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-5">
            <SectionHead
              size="md"
              title={t.caseTitle}
              intro={t.caseIntro}
              introClassName="md:text-lg"
            />
            <Reveal as="ul" delay={200} className="mt-8 border-t border-[#0D332B]/14">
              {t.valuePoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 border-b border-[#0D332B]/14 py-4 text-base leading-relaxed text-[#0D332B]"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#B0FF5B]">
                    <Check size={14} strokeWidth={2.5} aria-hidden="true" className="text-[#0D332B]" />
                  </span>
                  {point}
                </li>
              ))}
            </Reveal>
            <Reveal delay={260} className="mt-10">
              <MagneticButton href={localizedPath("/etudes-de-cas", locale)} variant="ink" className="w-full whitespace-nowrap sm:w-auto">
                {t.caseCta}
              </MagneticButton>
            </Reveal>
          </div>
        </div>
      </section>

      {/* The digital pole, as ledger rows. */}
      <section
        id="digital"
        className="scroll-mt-24 border-t border-[#0D332B]/10 bg-[#F6F7F4] py-24 md:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <SectionHead
              className="lg:col-span-8"
              title={t.digitalTitle}
              intro={t.digitalIntro}
            />
            <Reveal delay={200} className="lg:col-span-4 lg:justify-self-end lg:pb-2">
              <MagneticButton href={localizedPath("/services/digital", locale)} variant="ink" className="w-full whitespace-nowrap sm:w-auto">
                {t.digitalCta}
              </MagneticButton>
            </Reveal>
          </div>
          <LedgerList items={t.digitalServices} className="mt-14 md:mt-20" />
        </div>
      </section>

      {/* Method: the homepage rail. */}
      <section
        id="methode"
        className="scroll-mt-24 border-t border-[#0D332B]/10 bg-[#FCFDFC] py-24 md:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="h-fit lg:sticky lg:top-32 lg:col-span-5">
              <SectionHead
                size="md"
                title={t.methodTitle}
                intro={t.methodIntro}
              />
            </div>
            <div className="lg:col-span-7">
              <MethodRail steps={t.method} ground="bg-[#FCFDFC]" />
            </div>
          </div>
        </div>
      </section>

      {/* FaqList émet le FAQPage à partir des questions affichées (answerText). */}
      <div id="faq" className="scroll-mt-24">
        <FaqList
          intro={t.faqIntro}
          items={t.faq}
          locale={locale}
        />
      </div>

      <ClosingCta
        id="prochaine-etape"
        title={t.closingTitle}
        intro={t.closingIntro}
        secondary={{ label: t.seeOffers, href: localizedPath("/offres", locale) }}
      />
    </div>
  );
}
