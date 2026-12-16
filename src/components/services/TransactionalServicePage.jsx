import MagneticButton from "../ui/MagneticButton";
import { PageHero, ClosingCta, SectionHead, LedgerList, FaqList } from "../kit";
import CheckRows from "./commercial-b/CheckRows";
import { MethodSection } from "../kit";
import JsonLd from "../seo/JsonLd";
import { faqSchema, serviceSchema } from "../../lib/structured-data";
import ServiceLongForm, { Rich, plain } from "./ServiceLongForm";
import { LONG_FORMS } from "../../content/services/transactional-long-forms";
import { LONG_FORMS as LONG_FORMS_EN } from "../../content/services/transactional-long-forms.en";
import { alternatesFor, localizedPath } from "@/lib/i18n/routes";
import { pick } from "@/lib/i18n/pick";

/*
 * Gabarit des pages services « transactionnelles » (fichier, qualification,
 * campagnes email et SMS) : le contenu vient de lib/transactional-services.js,
 * la mise en page suit la grammaire de l'accueil (DESIGN.md).
 */
const SERVICE_VISUALS = {
  "/services/prospection-commerciale-externalisee": {
    src: "/images/manager-prospection-externalisee.webp",
    alt: "Manager en costume dans un open space équipé de postes de travail",
    position: "center 35%",
  },
  "/services/fichier-prospection-b2b": {
    src: "/images/equipe/equipe-5-v3.webp",
    alt: "Membre de l'équipe commerciale en appel, relisant un fichier de prospection",
    position: "center",
  },
  "/services/qualification-leads-b2b": {
    src: "/images/equipe/equipe-2-v3.webp",
    alt: "Membre de l'équipe commerciale en appel à son poste",
    position: "center",
  },
  "/services/campagnes-email-sms-b2b": {
    src: "/images/equipe/equipe-4-v2.webp",
    alt: "Membre de l'équipe commerciale prenant des notes pendant un appel",
    position: "center",
  },
  "/services/marketing-b2b-externalise": {
    src: "/images/equipe/equipe-7-v3.webp",
    alt: "Membre de l'équipe commerciale en appel, au clavier",
    position: "center",
  },
  "/services/agence-generation-de-leads-paris": {
    src: "/images/equipe-bureaux.webp",
    alt: "L'équipe Suzali Conseil dans ses bureaux à Paris",
    position: "center",
  },
};

// Textes alternatifs anglais des visuels ci-dessus (même clé : le chemin français de la page).
const SERVICE_VISUAL_ALTS_EN = {
  "/services/prospection-commerciale-externalisee": "Manager in a suit in an open-plan office fitted with workstations",
  "/services/fichier-prospection-b2b": "Sales team member on a call, reviewing a prospect database",
  "/services/qualification-leads-b2b": "Sales team member on a call at their desk",
  "/services/campagnes-email-sms-b2b": "Sales team member taking notes during a call",
  "/services/marketing-b2b-externalise": "Sales team member on a call, typing on a keyboard",
  "/services/agence-generation-de-leads-paris": "The Suzali Conseil team in its Paris offices",
};

const COPY = {
  fr: {
    services: { label: "Services", href: "/services" },
    defaultParent: { label: "Prospection commerciale", href: "/services/commercial" },
    defaultFootnote:
      "L’accompagnement est assuré à distance dans toute la France, notamment pour des entreprises situées à Paris, Lyon, Bordeaux, Nantes et dans les autres bassins économiques, sans prétendre disposer de bureaux locaux.",
    talk: "Parler de votre projet",
    offers: "Consulter les offres",
    suitableTitle: "Un dispositif adapté à votre organisation",
    deliverablesTitle: "Ce que votre équipe reçoit",
    processTitle: "Un processus clair, du cadrage au passage de relais",
    relatedTitle: "Services associés",
  },
  en: {
    services: { label: "Services", href: "/en/services" },
    defaultParent: { label: "Sales prospecting", href: "/en/services/sales" },
    defaultFootnote:
      "Support is provided remotely across France, including for companies based in Paris, Lyon, Bordeaux, Nantes and other business hubs, without claiming to have local offices.",
    talk: "Discuss your project",
    offers: "View our offers",
    suitableTitle: "A setup suited to your organization",
    deliverablesTitle: "What your team receives",
    processTitle: "A clear process, from scoping to handoff",
    relatedTitle: "Related services",
  },
};

/** locale : "en" pour les pages /en (service vient alors de lib/i18n/transactional-services-en.js). */
export default function TransactionalServicePage({ service, locale = "fr" }) {
  const t = pick(COPY, locale);
  // Visuels rangés par chemin français : une page anglaise retrouve le sien par la table des routes.
  const visualKey = locale === "en" ? (alternatesFor(service.path)?.fr ?? service.path) : service.path;
  const baseVisual = SERVICE_VISUALS[visualKey] ?? SERVICE_VISUALS["/services/prospection-commerciale-externalisee"];
  const visual =
    locale === "en"
      ? {
          ...baseVisual,
          alt:
            SERVICE_VISUAL_ALTS_EN[visualKey] ??
            SERVICE_VISUAL_ALTS_EN["/services/prospection-commerciale-externalisee"],
        }
      : baseVisual;

  // Contenu éditorial long de la page (sections, questions en plus, articles liés), s'il existe.
  const extra = (locale === "en" ? LONG_FORMS_EN : LONG_FORMS)[service.path];
  const faqs = [...service.faqs, ...(extra?.faqs ?? [])];

  return (
    <main className="overflow-x-clip bg-[#F6F7F4] text-[#0D332B]">
      {/* FAQPage émis ici : FaqList est rendu plus bas avec jsonLd={false}. */}
      <JsonLd
        data={[
          serviceSchema({
            name: service.h1,
            description: service.description,
            path: service.path,
          }),
          faqSchema(
            faqs.map(([question, answer]) => ({ question, answer: plain(answer) })),
            service.path,
          ),
        ]}
      />

      <PageHero
        title={service.h1}
        intro={service.introduction}
        breadcrumbs={[
          t.services,
          service.parent ?? t.defaultParent,
          { label: service.h1, href: service.path },
        ]}
        image={visual.src}
        imageAlt={visual.alt}
        imagePosition={visual.position}
        actions={
          <>
            <MagneticButton href={localizedPath("/contact", locale)} variant="primary" className="w-full whitespace-nowrap sm:w-auto">
              {t.talk}
            </MagneticButton>
            <MagneticButton href={localizedPath("/offres", locale)} variant="outline-light" className="w-full whitespace-nowrap sm:w-auto">
              {t.offers}
            </MagneticButton>
          </>
        }
      />

      {/* Pour qui */}
      <section className="bg-[#F6F7F4] py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <SectionHead
            size="md"
            className="lg:col-span-5"
            title={t.suitableTitle}
          />
          <CheckRows items={service.suitableFor} className="lg:col-span-7 lg:mt-3" />
        </div>
      </section>

      {/* Livrables */}
      <section className="relative overflow-hidden bg-[#0D332B] py-24 text-[#F7FAF8] md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead tone="ink" size="md" title={t.deliverablesTitle} className="max-w-3xl" />
          <CheckRows tone="ink" columns={2} items={service.deliverables} className="mt-12 md:mt-16" />
        </div>
      </section>

      <MethodSection
        ground="bg-[#FCFDFC]"
        className="bg-[#FCFDFC]"
        title={t.processTitle}
        steps={service.process.map(([title, description]) => ({ title, description }))}
        footnote={service.footnote ?? t.defaultFootnote}
      />

      {extra && (
        <ServiceLongForm
          content={{ sections: extra.sections, related: { articles: extra.articles } }}
          locale={locale}
        />
      )}

      <FaqList
        jsonLd={false}
        locale={locale}
        items={faqs.map(([question, answer]) => ({
          question,
          answer: typeof answer === "string" ? answer : <Rich parts={answer} />,
          answerText: plain(answer),
        }))}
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
        primary={{ label: t.talk, href: localizedPath("/contact", locale) }}
        secondary={{ label: t.offers, href: localizedPath("/offres", locale) }}
      />
    </main>
  );
}
