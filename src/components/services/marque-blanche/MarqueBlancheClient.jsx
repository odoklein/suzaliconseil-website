"use client";

import { Check } from "lucide-react";
import MagneticButton from "../../ui/MagneticButton";
import { PageHero, ClosingCta, SectionHead, Reveal, LedgerList } from "../../kit";
import FigureStrip from "../commercial-b/FigureStrip";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { localizedPath } from "@/lib/i18n/routes";
import { pick } from "@/lib/i18n/pick";

const CONTAINER = "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8";

const COPY = {
  fr: {
    figures: [
      { value: "Votre nom", label: "Nos commerciaux se présentent sous votre marque" },
      { value: "Vos outils", label: "Votre CRM, vos scripts, vos conditions de vente" },
      { value: "Vos règles", label: "Périmètre, remises et conditions écrits avant le démarrage" },
      { value: "Hebdo", label: "Reporting des échanges, devis et signatures" },
    ],
    principles: [
      {
        title: "Votre Identité de Marque",
        description: "Nous utilisons vos adresses emails, votre CRM et votre identité de marque.",
      },
      {
        title: "Experts en Closing",
        description: "Nos commerciaux sont formés aux cycles de vente longs et complexes.",
      },
      {
        title: "Scalabilité Immédiate",
        description: "Augmentez ou réduisez votre force de frappe selon votre saisonnalité.",
      },
      {
        title: "Contrôle Qualité",
        description: "Reporting hebdomadaire détaillé des échanges, devis et signatures.",
      },
    ],
    solutions: [
      {
        title: "Closing Externalisé",
        desc: "Confiez-nous vos leads qualifiés. Nous gérons la négociation et le closing final pour transformer l'opportunité en vente.",
        points: ["Négociation expert B2B", "Gestion des contrats", "Closing haute performance"],
      },
      {
        title: "Account Management",
        desc: "Fidélisez et développez votre portefeuille clients existant grâce à une gestion de compte proactive et orientée upselling.",
        points: ["Suivi client régulier", "Détection d'opportunités", "Réduction du churn"],
      },
      {
        title: "Débordement Commercial",
        desc: "Besoin de renfort ponctuel ? Nous absorbons vos pics d'activité pour ne laisser passer aucune opportunité.",
        points: ["Formation à votre offre", "Démarrage rapide", "Flexibilité contractuelle"],
      },
    ],
    heroTitle: "Force de vente externalisée en marque blanche",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Prospection commerciale", href: "/services/commercial" },
      { label: "Force de vente externalisée", href: "/services/vente-marque-blanche" },
    ],
    heroIntro:
      "Déléguez votre closing à des professionnels de la vente. Nous agissons en votre nom, avec vos outils, pour transformer vos opportunités en contrats signés.",
    imageAlt: "L'équipe de prospection commerciale de Suzali Conseil dans ses bureaux",
    primaryAction: "Externaliser mes ventes",
    principleTitle: "Votre Force de Vente Supplétive",
    principleIntro:
      "Le « White Label Selling » vous permet de scaler vos ventes instantanément sans les coûts fixes d'une équipe interne.",
    solutionsTitle: "Nos Solutions de Vente Outsourcée",
    solutionsIntro:
      "Une approche sur mesure pour s'intégrer parfaitement à vos processus de vente actuels.",
    closingTitle: "Scalez votre vente sans limites.",
    closingLine: "Confidentialité · Vos outils et votre CRM · Sans engagement",
    closingPrimary: "Démarrer mon partenariat",
  },
  en: {
    figures: [
      { value: "Your name", label: "Our sales reps introduce themselves under your brand" },
      { value: "Your tools", label: "Your CRM, your scripts, your terms of sale" },
      { value: "Your rules", label: "Scope, discounts and terms written down before kickoff" },
      { value: "Weekly", label: "Reporting on conversations, quotes and signed deals" },
    ],
    principles: [
      {
        title: "Your Brand Identity",
        description: "We use your email addresses, your CRM and your brand identity.",
      },
      {
        title: "Closing Experts",
        description: "Our sales reps are trained for long, complex sales cycles.",
      },
      {
        title: "Instant Scalability",
        description: "Scale your sales capacity up or down to match your seasonality.",
      },
      {
        title: "Quality Control",
        description: "Detailed weekly reporting on conversations, quotes and signed deals.",
      },
    ],
    solutions: [
      {
        title: "Outsourced Closing",
        desc: "Hand us your qualified leads. We handle the negotiation and the final close to turn the opportunity into a sale.",
        points: ["Expert B2B negotiation", "Contract management", "High-performance closing"],
      },
      {
        title: "Account Management",
        desc: "Retain and grow your existing customer portfolio with proactive, upsell-focused account management.",
        points: ["Regular customer follow-up", "Opportunity detection", "Churn reduction"],
      },
      {
        title: "Sales Overflow",
        desc: "Need extra hands for a while? We absorb your peaks in activity so that no opportunity slips through.",
        points: ["Training on your offer", "Fast start", "Contractual flexibility"],
      },
    ],
    heroTitle: "Outsourced sales force under your own brand",
    breadcrumbs: [
      { label: "Services", href: "/en/services" },
      { label: "Sales prospecting", href: "/en/services/sales" },
      { label: "Outsourced sales force", href: "/en/services/white-label-sales" },
    ],
    heroIntro:
      "Delegate your closing to sales professionals. We act on your behalf, with your tools, to turn your opportunities into signed contracts.",
    imageAlt: "The Suzali Conseil sales prospecting team in its offices",
    primaryAction: "Outsource my sales",
    principleTitle: "Your Supplementary Sales Force",
    principleIntro:
      "White-label selling lets you scale your sales instantly without the fixed costs of an in-house team.",
    solutionsTitle: "Our Outsourced Sales Solutions",
    solutionsIntro:
      "A tailored approach that fits seamlessly into your current sales processes.",
    closingTitle: "Scale your sales without limits.",
    closingLine: "Confidentiality · Your tools and your CRM · No commitment",
    closingPrimary: "Start my partnership",
  },
};

export default function MarqueBlancheClient({ children }) {
  const locale = useLocale();
  const t = pick(COPY, locale);

  return (
    <div className="min-h-screen bg-[#F6F7F4] text-[#0D332B]">
      <PageHero
        title={t.heroTitle}
        breadcrumbs={t.breadcrumbs}
        intro={t.heroIntro}
        image="/images/equipeprospection.png"
        imageAlt={t.imageAlt}
        imagePosition="center 42%"
        actions={
          <MagneticButton href={localizedPath("/contact", locale)} variant="primary" className="w-full whitespace-nowrap sm:w-auto">
            {t.primaryAction}
          </MagneticButton>
        }
      />

      <FigureStrip items={t.figures} />

      {/* Le principe */}
      <section className="mt-10 bg-[#0D332B] py-24 text-[#F7FAF8] md:mt-14 md:py-32">
        <div className={`${CONTAINER} grid gap-14 lg:grid-cols-12 lg:gap-16`}>
          <SectionHead
            tone="ink"
            size="md"
            className="lg:col-span-5"
            title={t.principleTitle}
            intro={t.principleIntro}
            introClassName="md:text-lg"
          />
          <LedgerList tone="ink" items={t.principles} className="lg:col-span-7 lg:mt-3" />
        </div>
      </section>

      {/* Solutions */}
      <section className="bg-[#FCFDFC] py-24 md:py-32">
        <div className={CONTAINER}>
          <SectionHead
            className="max-w-4xl"
            title={t.solutionsTitle}
            intro={t.solutionsIntro}
          />

          <ul className="mt-14 border-t border-[#0D332B]/14 md:mt-20">
            {t.solutions.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                delay={i * 80}
                className="grid gap-8 border-b border-[#0D332B]/14 py-10 md:py-14 lg:grid-cols-12 lg:gap-16"
              >
                <div className="lg:col-span-6">
                  <h3 className="font-heading text-[clamp(1.6rem,2.6vw,2.4rem)] font-semibold leading-[1.05] tracking-[-0.04em] text-[#0D332B]">
                    {s.title}
                  </h3>
                  <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#4E605B] md:text-lg">
                    {s.desc}
                  </p>
                </div>
                <ul className="border-t border-[#0D332B]/14 lg:col-span-6 lg:mt-2">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-start gap-3.5 border-b border-[#0D332B]/14 py-4">
                      <Check size={17} strokeWidth={2.75} aria-hidden="true" className="mt-1 shrink-0 text-[#4E8D38]" />
                      <span className="text-base leading-relaxed text-[#2C4640]">{p}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Partie éditoriale longue (voir ServiceLongForm) */}
      {children}

      <ClosingCta
        title={t.closingTitle}
        intro={
          <span className="font-mono text-[0.85rem] leading-relaxed">
            {t.closingLine}
          </span>
        }
        primary={{ label: t.closingPrimary, href: localizedPath("/contact", locale) }}
      />
    </div>
  );
}
