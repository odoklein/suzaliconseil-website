import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import MagneticButton from "../../ui/MagneticButton";
import {
  PageHero,
  ClosingCta,
  SectionHead,
  Reveal,
  LedgerList,
  FaqList,
} from "../../kit";
import CheckRows from "../commercial-b/CheckRows";
import { MethodSection } from "../../kit";
import { faqSchema, serviceSchema } from "../../../lib/structured-data";
import { growthStandardOffer, venteAuRdvOffer } from "../../../lib/offer-schemas";
import JsonLd from "../../seo/JsonLd";
import {
  GROWTH_STANDARD_OFFER,
  VENTE_RDV_OFFER,
} from "../../../lib/transactional-services";
import { CASE_STUDIES } from "../../../lib/case-studies";
import {
  GROWTH_STANDARD_OFFER_EN,
  VENTE_RDV_OFFER_EN,
  growthStandardOfferEn,
  venteAuRdvOfferEn,
} from "@/lib/i18n/transactional-services-en";
import { CASE_STUDIES as CASE_STUDIES_EN } from "@/lib/i18n/case-studies-en";
import { localizedPath } from "@/lib/i18n/routes";
import { pick } from "@/lib/i18n/pick";

/*
 * Page dédiée à « prospection commerciale externalisée » : la requête la plus
 * vue du site (99 + 74 impressions sur 28 j au 03/10/2026, position ~47),
 * jusqu'ici servie par le gabarit générique TransactionalServicePage.
 *
 * En page 1, Google montre des guides « interne ou externe ? » : la page
 * répond donc aussi à cette intention de décision (définition, comparatif,
 * prix), en plus de l'intention d'achat.
 *
 * Les prix viennent du catalogue (/offres) et le cas client de
 * case-studies.js : aucun chiffre n'est introduit ici.
 */

const COPY = {
  fr: {
    case: CASE_STUDIES.find((c) => c.id === "editeur-rh"),
    growth: GROWTH_STANDARD_OFFER,
    vente: VENTE_RDV_OFFER,
    offers: () => [growthStandardOffer(), venteAuRdvOffer()],
    comparison: [
      [
        "Délai de démarrage",
        "Recrutement puis formation : plusieurs mois avant un rythme normal.",
        "Campagnes actives sous 7 jours après validation du ciblage et des messages.",
      ],
      [
        "Structure du coût",
        "Salaire chargé, outils, données et temps de management, que les résultats suivent ou non.",
        "Un forfait mensuel et une part variable par rendez-vous validé.",
      ],
      [
        "Outils et données",
        "À choisir, payer et paramétrer : fichier, outil d'envoi, CRM.",
        "Inclus : fichier vérifié, outils d'envoi, suivi des échanges et intégration à votre CRM.",
      ],
      [
        "Encadrement",
        "Un manager forme, suit et motive les commerciaux.",
        "L'équipe est pilotée pour vous et vous rend compte chaque semaine.",
      ],
      [
        "Connaissance de l'offre",
        "Maximale : vos équipes vivent votre produit au quotidien.",
        "À transmettre : c'est l'objet du cadrage et des points de calibrage.",
      ],
    ],
    prerequisites: [
      [
        "Une cible que vous savez nommer",
        "Des secteurs, des tailles d'entreprise et des fonctions précis. Plus la cible est floue, plus le coût par rendez-vous monte.",
      ],
      [
        "Quelqu'un pour reprendre les rendez-vous",
        "Un rendez-vous qualifié perd sa valeur s'il attend une semaine. Il faut un commercial ou un dirigeant disponible pour le mener.",
      ],
      [
        "Un panier qui justifie un contact direct",
        "Pour un produit à faible panier vendu à un marché de masse, le coût d'un appel ne se rentabilise pas. Nous vous le dirons pendant l'audit.",
      ],
    ],
    crumbServices: { label: "Services", href: "/services" },
    crumbCommercial: { label: "Prospection commerciale", href: "/services/commercial" },
    meta: (offer) => `Offre ${offer.name} : à partir de ${offer.price} ${offer.billing}`,
    heroAlt: "Hichem Hammouche, président-fondateur de Suzali Conseil, dans l'open space de l'agence",
    audit: "Demander un audit gratuit",
    seePricing: "Voir les tarifs",
    definitionTitle: "Qu'est-ce que la prospection commerciale externalisée ?",
    definition: [
      "C'est le fait de confier tout ou partie de votre prospection à une équipe extérieure plutôt qu'à des commerciaux recrutés en interne. Cette équipe identifie les entreprises qui correspondent à votre cible, contacte les décideurs, qualifie leur besoin et transmet les opportunités à vos vendeurs, qui gardent la main sur la vente.",
      "Vous payez un service qui démarre en quelques jours, avec ses outils, ses données et sa méthode, au lieu d'assumer un salaire, un temps de formation et le risque d'un mauvais recrutement. En contrepartie, votre offre doit être transmise à l'équipe : c'est tout l'enjeu du cadrage.",
    ],
    suitableTitle: "Un dispositif adapté à votre organisation",
    deliverablesTitle: "Ce que votre équipe reçoit",
    compareTitle: "Prospecter en interne ou externaliser ?",
    compareIntro:
      "Les deux modèles fonctionnent. Ils ne coûtent pas la même chose, ne démarrent pas au même rythme et ne demandent pas le même investissement de votre part.",
    criterion: "Critère",
    inHouse: "Équipe interne",
    outsourced: "Prospection externalisée",
    keepInHouse: (
      <>
        <strong className="font-semibold text-[#0D332B]">Quand garder la prospection en interne ?</strong>{" "}
        Quand chaque appel demande une expertise produit très pointue, ou
        quand la prospection est aussi un moyen de former vos futurs
        vendeurs. Beaucoup d&apos;entreprises font les deux : elles
        externalisent pour ouvrir un marché et valider le discours, puis
        recrutent une fois que ça marche.
      </>
    ),
    pricingTitle: "Combien coûte la prospection externalisée chez Suzali ?",
    pricingIntro:
      "Un forfait couvre l'équipe, le ciblage, les outils et le pilotage. La part variable s'applique aux rendez-vous validés selon vos critères.",
    recommended: "Recommandé",
    growthText:
      "La prospection externalisée complète : une équipe dédiée qui cible, contacte, qualifie et vous transmet des rendez-vous.",
    venteText: "Pour un besoin centré sur la prise de rendez-vous par téléphone.",
    venteLink: "Prise de rendez-vous B2B qualifiés",
    compareOffers: "Comparer toutes les offres",
    methodTitle: "Du cadrage au rendez-vous dans votre agenda",
    methodFootnote:
      "L’accompagnement est assuré à distance dans toute la France, notamment pour des entreprises situées à Paris, Lyon, Bordeaux, Nantes et dans les autres bassins économiques, sans prétendre disposer de bureaux locaux.",
    caseExample: "Un exemple · ",
    caseAll: "Voir toutes les études de cas",
    caseDone: "Ce que nous avons mis en place",
    successTitle: "Ce qui fait réussir une prospection externalisée",
    successIntro:
      "L'externalisation n'est pas la bonne réponse pour toutes les entreprises. Elle donne des résultats quand trois conditions sont réunies.",
    relatedTitle: "Services associés",
    closingTitle: "Votre prospection peut-elle être externalisée ?",
    closingIntro:
      "L'audit est gratuit et sans engagement : nous regardons votre cible, votre offre et votre cycle de vente, puis nous vous disons si l'externalisation a du sens et ce qu'elle coûterait.",
  },
  en: {
    case: CASE_STUDIES_EN.find((c) => c.id === "editeur-rh"),
    growth: GROWTH_STANDARD_OFFER_EN,
    vente: VENTE_RDV_OFFER_EN,
    offers: () => [growthStandardOfferEn(), venteAuRdvOfferEn()],
    comparison: [
      [
        "Time to start",
        "Hiring, then training: several months before reaching a normal pace.",
        "Campaigns live within 7 days of approval of the targeting and messages.",
      ],
      [
        "Cost structure",
        "Fully loaded salary, tools, data and management time, whether or not results follow.",
        "A monthly flat fee and a variable part per validated meeting.",
      ],
      [
        "Tools and data",
        "To be chosen, paid for and set up: database, sending tool, CRM.",
        "Included: verified database, sending tools, tracking of exchanges and integration with your CRM.",
      ],
      [
        "Supervision",
        "A manager trains, monitors and motivates the sales reps.",
        "The team is managed for you and reports to you every week.",
      ],
      [
        "Knowledge of the offer",
        "Maximum: your teams live your product every day.",
        "To be passed on: that is the purpose of scoping and calibration meetings.",
      ],
    ],
    prerequisites: [
      [
        "A target you can name",
        "Specific sectors, company sizes and roles. The vaguer the target, the higher the cost per meeting.",
      ],
      [
        "Someone to take over the meetings",
        "A qualified meeting loses its value if it waits a week. You need a sales rep or a business owner available to lead it.",
      ],
      [
        "A deal size that justifies direct contact",
        "For a low-value product sold to a mass market, the cost of a call doesn't pay off. We will tell you during the audit.",
      ],
    ],
    crumbServices: { label: "Services", href: "/en/services" },
    crumbCommercial: { label: "Sales prospecting", href: "/en/services/sales" },
    meta: (offer) => `${offer.name} offer: from ${offer.price} ${offer.billing}`,
    heroAlt: "Hichem Hammouche, founder and president of Suzali Conseil, in the agency's open-plan office",
    audit: "Request a free audit",
    seePricing: "See pricing",
    definitionTitle: "What is outsourced sales prospecting?",
    definition: [
      "It means entrusting all or part of your prospecting to an external team rather than to sales reps hired in-house. This team identifies the companies that match your target, contacts the decision-makers, qualifies their need and passes the opportunities on to your salespeople, who stay in control of the sale.",
      "You pay for a service that starts within a few days, with its own tools, data and method, instead of taking on a salary, training time and the risk of a bad hire. In return, your offer has to be passed on to the team: that is what scoping is all about.",
    ],
    suitableTitle: "A setup suited to your organization",
    deliverablesTitle: "What your team receives",
    compareTitle: "Prospect in-house or outsource?",
    compareIntro:
      "Both models work. They don't cost the same, don't start at the same pace and don't require the same investment on your part.",
    criterion: "Criterion",
    inHouse: "In-house team",
    outsourced: "Outsourced prospecting",
    keepInHouse: (
      <>
        <strong className="font-semibold text-[#0D332B]">When should you keep prospecting in-house?</strong>{" "}
        When each call requires highly specialized product expertise, or when prospecting is also a way to
        train your future salespeople. Many companies do both: they outsource to open up a market and
        validate the pitch, then hire once it works.
      </>
    ),
    pricingTitle: "How much does outsourced prospecting cost at Suzali?",
    pricingIntro:
      "A flat fee covers the team, targeting, tools and management. The variable part applies to meetings validated against your criteria.",
    recommended: "Recommended",
    growthText:
      "Complete outsourced prospecting: a dedicated team that targets, contacts and qualifies prospects, then hands meetings over to you.",
    venteText: "For a need focused on appointment setting by phone.",
    venteLink: "Qualified B2B appointment setting",
    compareOffers: "Compare all offers",
    methodTitle: "From scoping to a meeting in your calendar",
    methodFootnote:
      "Support is provided remotely across France, including for companies based in Paris, Lyon, Bordeaux, Nantes and other business hubs, without claiming to have local offices.",
    caseExample: "An example · ",
    caseAll: "See all case studies",
    caseDone: "What we put in place",
    successTitle: "What makes outsourced prospecting succeed",
    successIntro:
      "Outsourcing is not the right answer for every company. It delivers results when three conditions are met.",
    relatedTitle: "Related services",
    closingTitle: "Can your prospecting be outsourced?",
    closingIntro:
      "The audit is free and with no commitment: we look at your target, your offer and your sales cycle, then tell you whether outsourcing makes sense and what it would cost.",
  },
};

const CONTAINER = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";
const BODY = "text-lg leading-relaxed text-[#4E605B]";
const INK_LINK =
  "font-semibold text-[#0D332B] underline decoration-[#B0FF5B] decoration-[3px] underline-offset-[6px] transition-colors hover:decoration-[#0D332B]";

/** locale : "en" pour /en/services/outsourced-sales-prospecting (service vient alors de transactional-services-en.js). */
export default function ProspectionExternaliseePage({ service, locale = "fr" }) {
  const t = pick(COPY, locale);
  const CASE = t.case;
  const GROWTH = t.growth;
  const VENTE = t.vente;
  const structuredData = [
    serviceSchema({
      name: service.h1,
      description: service.description,
      path: service.path,
      // Les deux offres affichées sur cette page (deux cartes distinctes) ont chacune leur
      // Offer : Growth Standard (abonnement + part variable) et Vente au Rendez-Vous.
      offers: t.offers(),
    }),
    faqSchema(
      service.faqs.map(([question, answer]) => ({ question, answer })),
      service.path,
    ),
  ];

  return (
    <main className="overflow-x-clip bg-[#F6F7F4] text-[#0D332B]">
      {/* FAQPage émis ici (avec son @id) : FaqList est rendu avec jsonLd={false}. */}
      <JsonLd data={structuredData} />

      <PageHero
        title={service.h1}
        intro={service.introduction}
        breadcrumbs={[
          t.crumbServices,
          t.crumbCommercial,
          { label: service.h1, href: service.path },
        ]}
        meta={t.meta(GROWTH)}
        image="/images/manager-prospection-externalisee.webp"
        imageAlt={t.heroAlt}
        imagePosition="center 35%"
        actions={
          <>
            <MagneticButton href={localizedPath("/contact", locale)} variant="primary" className="w-full whitespace-nowrap sm:w-auto">
              {t.audit}
            </MagneticButton>
            <MagneticButton href="#tarifs" variant="outline-light" className="w-full whitespace-nowrap sm:w-auto">
              {t.seePricing}
            </MagneticButton>
          </>
        }
      />

      {/* Définition : la réponse courte, en tête de page */}
      <section className="bg-[#F6F7F4] py-24 md:py-32">
        <div className={`${CONTAINER} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
          <SectionHead
            size="md"
            className="lg:col-span-5"
            title={t.definitionTitle}
          />
          <Reveal delay={120} className={`max-w-[62ch] space-y-6 lg:col-span-7 lg:pt-3 md:text-xl ${BODY}`}>
            {t.definition.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Pour qui */}
      <section className="border-t border-[#0D332B]/10 bg-[#FCFDFC] py-24 md:py-32">
        <div className={`${CONTAINER} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
          <SectionHead
            size="md"
            className="lg:col-span-5"
            title={t.suitableTitle}
          />
          <CheckRows items={service.suitableFor} className="lg:col-span-7 lg:mt-3" />
        </div>
      </section>

      {/* Livrables */}
      <section className="bg-[#0D332B] py-24 text-[#F7FAF8] md:py-32">
        <div className={CONTAINER}>
          <SectionHead tone="ink" size="md" title={t.deliverablesTitle} className="max-w-3xl" />
          <CheckRows tone="ink" columns={2} items={service.deliverables} className="mt-12 md:mt-16" />
        </div>
      </section>

      {/* Interne ou externalisé : l'intention « décider » */}
      <section className="bg-[#F6F7F4] py-24 md:py-32">
        <div className={CONTAINER}>
          <SectionHead
            className="max-w-4xl"
            title={t.compareTitle}
            intro={t.compareIntro}
          />

          {/* Below md the table becomes one hairline block per criterion, so the
              answer column is never scrolled off-screen. */}
          <dl className="mt-14 border-t border-[#0D332B]/14 md:hidden">
            {t.comparison.map(([criterion, inHouse, outsourced]) => (
              <div key={criterion} className="border-b border-[#0D332B]/14 py-6">
                <dt className="font-heading text-lg font-semibold tracking-[-0.025em] text-[#0D332B]">{criterion}</dt>
                <dd className="mt-3 text-[15px] leading-relaxed text-[#4E605B]">
                  <span className="block text-sm font-semibold text-[#0D332B]">{t.inHouse}</span>
                  {inHouse}
                </dd>
                <dd className="mt-3 rounded-[12px] bg-[#0D332B] p-4 text-[15px] leading-relaxed text-[#E4ECE8]">
                  <span className="block text-sm font-semibold text-[#F7FAF8]">{t.outsourced}</span>
                  {outsourced}
                </dd>
              </div>
            ))}
          </dl>

          <Reveal
            variant="focus"
            className="mt-14 hidden overflow-x-auto rounded-[22px] bg-[#FCFDFC] ring-1 ring-[#0D332B]/10 md:mt-16 md:block"
          >
            <table className="w-full min-w-[640px] border-collapse text-left text-[15px] leading-relaxed md:text-base">
              <thead>
                <tr>
                  <th scope="col" className="w-[22%] px-5 py-5 text-sm font-semibold text-[#4E605B] md:px-7">
                    {t.criterion}
                  </th>
                  <th scope="col" className="w-[39%] px-5 py-5 text-sm font-semibold text-[#4E605B] md:px-7">
                    {t.inHouse}
                  </th>
                  <th scope="col" className="w-[39%] bg-[#0D332B] px-5 py-5 text-sm font-semibold text-[#F7FAF8] md:px-7">
                    {t.outsourced}
                  </th>
                </tr>
              </thead>
              <tbody>
                {t.comparison.map(([criterion, inHouse, outsourced]) => (
                  <tr key={criterion} className="align-top">
                    <th
                      scope="row"
                      className="border-t border-[#0D332B]/10 px-5 py-5 font-semibold tracking-[-0.01em] text-[#0D332B] md:px-7"
                    >
                      {criterion}
                    </th>
                    <td className="border-t border-[#0D332B]/10 px-5 py-5 text-[#4E605B] md:px-7">{inHouse}</td>
                    <td className="border-t border-white/12 bg-[#0D332B] px-5 py-5 text-[#E4ECE8] md:px-7">
                      {outsourced}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          <Reveal as="p" delay={100} className={`mt-12 max-w-[62ch] ${BODY}`}>
            {t.keepInHouse}
          </Reveal>
        </div>
      </section>

      {/* Tarifs, lus dans le catalogue */}
      <section id="tarifs" className="scroll-mt-28 border-t border-[#0D332B]/10 bg-[#FCFDFC] py-24 md:py-32">
        <div className={CONTAINER}>
          <SectionHead
            className="max-w-4xl"
            title={t.pricingTitle}
            intro={t.pricingIntro}
          />

          <Reveal
            variant="focus"
            className="mt-14 grid grid-cols-1 overflow-hidden rounded-[22px] bg-[#F6F7F4] ring-1 ring-[#0D332B]/10 md:mt-16 lg:grid-cols-[1.15fr_0.85fr]"
          >
            <article className="flex flex-col bg-[#0D332B] p-8 text-[#F7FAF8] lg:p-12">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-heading text-2xl font-semibold tracking-[-0.035em]">
                  {GROWTH.name}
                </h3>
                <span className="chip-status shrink-0" data-step="2">
                  {t.recommended}
                </span>
              </div>
              <p className="mt-8 font-heading text-[clamp(3rem,4.6vw,4.25rem)] font-semibold leading-none tracking-[-0.05em] tabular-nums">
                {GROWTH.price}
              </p>
              <p className="mt-3 font-mono text-[13px] text-[#B9CBC4]">{GROWTH.billing}</p>
              <p className="mt-6 max-w-[52ch] text-[15px] leading-relaxed text-[#CFDDD7] md:text-base">
                {t.growthText}
              </p>
              <ul className="mt-8 grid border-t border-white/12 pt-6 sm:grid-cols-2 sm:gap-x-8">
                {GROWTH.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 py-2">
                    <Check size={16} strokeWidth={2.75} aria-hidden="true" className="mt-0.5 shrink-0 text-[#B0FF5B]" />
                    <span className="text-[15px] leading-snug text-[#E4ECE8]">{feature}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="flex flex-col p-8 text-[#0D332B] lg:p-12">
              <h3 className="font-heading text-2xl font-semibold tracking-[-0.035em]">{VENTE.name}</h3>
              <p className="mt-8 font-heading text-[clamp(2.6rem,3.8vw,3.5rem)] font-semibold leading-none tracking-[-0.05em] tabular-nums">
                {VENTE.price}
              </p>
              <p className="mt-3 font-mono text-[13px] text-[#4E605B]">{VENTE.billing}</p>
              <p className="mt-6 text-[15px] leading-relaxed text-[#4E605B] md:text-base">
                {t.venteText}{" "}
                {VENTE.features[0]}.
              </p>
              <Link href={localizedPath("/services/prise-rendez-vous-b2b", locale)} className={`mt-6 self-start ${INK_LINK}`}>
                {t.venteLink}
              </Link>
              <div className="mt-auto pt-10">
                <MagneticButton href={localizedPath("/offres", locale)} variant="outline" className="w-full whitespace-nowrap sm:w-auto">
                  <span className="inline-flex items-center gap-2">
                    {t.compareOffers}
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </MagneticButton>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <MethodSection
        ground="bg-[#F6F7F4]"
        className="border-t border-[#0D332B]/10 bg-[#F6F7F4]"
        title={t.methodTitle}
        steps={service.process.map(([title, description]) => ({ title, description }))}
        footnote={t.methodFootnote}
      />

      {/* Cas client */}
      {CASE && (
        <section className="border-t border-[#0D332B]/10 bg-[#FCFDFC] py-24 md:py-32">
          <div className={`${CONTAINER} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
            <div className="lg:col-span-6">
              <Reveal
                as="h2"
                variant="mask"
                className="max-w-[24ch] font-heading text-[clamp(1.8rem,3vw,2.6rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-[#0D332B]"
              >
                {CASE.summary}
              </Reveal>
              <Reveal as="p" delay={160} className="mt-6 font-mono text-[0.8rem] text-[#4E605B]">
                {t.caseExample}{CASE.sector}
              </Reveal>
              <Reveal as="p" delay={200} className={`mt-6 max-w-[58ch] ${BODY}`}>
                {CASE.contexte}
              </Reveal>
              <Reveal delay={240} className="mt-8">
                <Link href={localizedPath("/etudes-de-cas", locale)} className={INK_LINK}>
                  {t.caseAll}
                </Link>
              </Reveal>
            </div>
            <div className="lg:col-span-6 lg:pt-3">
              <h3 className="font-heading text-[1.3rem] font-semibold tracking-[-0.03em] md:text-[1.5rem]">
                {t.caseDone}
              </h3>
              <CheckRows items={CASE.demarche} className="mt-6" />
            </div>
          </div>
        </section>
      )}

      {/* Conditions de réussite */}
      <section className="bg-[#0D332B] py-24 text-[#F7FAF8] md:py-32">
        <div className={`${CONTAINER} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
          <SectionHead
            tone="ink"
            size="md"
            className="lg:col-span-5"
            title={t.successTitle}
            intro={t.successIntro}
            introClassName="md:text-lg"
          />
          <LedgerList
            tone="ink"
            className="lg:col-span-7 lg:mt-3"
            items={t.prerequisites.map(([title, description]) => ({ title, description }))}
          />
        </div>
      </section>

      <FaqList
        jsonLd={false}
        locale={locale}
        items={service.faqs.map(([question, answer]) => ({ question, answer }))}
      />

      {/* Services associés */}
      <section className="border-t border-[#0D332B]/10 bg-[#FCFDFC] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead size="md" title={t.relatedTitle} />
          <LedgerList
            className="mt-12 md:mt-16"
            items={service.related.map(([href, label]) => ({ href, title: label }))}
          />
        </div>
      </section>

      <ClosingCta
        title={t.closingTitle}
        intro={t.closingIntro}
        primary={{ label: t.audit, href: localizedPath("/contact", locale) }}
      />
    </main>
  );
}
