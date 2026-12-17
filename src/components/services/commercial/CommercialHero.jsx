import MagneticButton from "../../ui/MagneticButton";
import { PageHero, Reveal } from "../../kit";
import { localizedPath } from "@/lib/i18n/routes";
import { pick } from "@/lib/i18n/pick";

const COPY = {
  fr: {
    title: "Solutions de prospection commerciale B2B",
    intro: "De la structuration de votre force de vente à la génération de leads qualifiés.",
    breadcrumbs: [
      { label: "Services", href: "/services" },
      { label: "Prospection commerciale", href: "/services/commercial" },
    ],
    audit: "Audit de prospection gratuit",
    discover: "Découvrir nos solutions",
    imageAlt: "L'équipe de prospection commerciale de Suzali Conseil dans ses bureaux",
    approachLabel: "Notre approche commerciale",
    statement:
      "Nous déployons les meilleures stratégies de prospection commerciale B2B en France pour booster votre croissance.",
  },
  en: {
    title: "B2B sales prospecting solutions",
    intro: "From structuring your sales force to generating qualified leads.",
    breadcrumbs: [
      { label: "Services", href: "/en/services" },
      { label: "Sales prospecting", href: "/en/services/sales" },
    ],
    audit: "Free prospecting audit",
    discover: "Explore our solutions",
    imageAlt: "The Suzali Conseil sales prospecting team in its offices",
    approachLabel: "Our sales approach",
    statement: "We deploy the best B2B sales prospecting strategies in France to boost your growth.",
  },
};

/** locale : passé par CommercialClientPage. */
export function CommercialHero({ locale = "fr" }) {
  const t = pick(COPY, locale);
  return (
    <>
      <PageHero
        title={t.title}
        intro={t.intro}
        breadcrumbs={t.breadcrumbs}
        actions={
          <>
            <MagneticButton href={localizedPath("/contact", locale)} variant="primary" className="w-full whitespace-nowrap sm:w-auto">
              {t.audit}
            </MagneticButton>
            <MagneticButton href="#services" variant="outline-light" className="w-full whitespace-nowrap sm:w-auto">
              {t.discover}
            </MagneticButton>
          </>
        }
        image="/images/equipeprospection.png"
        imageAlt={t.imageAlt}
        imagePosition="center 42%"
      />

      <section aria-label={t.approachLabel} className="bg-[#F6F7F4] py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal
            as="p"
            variant="focus"
            className="max-w-[28ch] font-heading text-[clamp(1.75rem,3.4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-[#0D332B]"
          >
            {t.statement}
          </Reveal>
        </div>
      </section>
    </>
  );
}
