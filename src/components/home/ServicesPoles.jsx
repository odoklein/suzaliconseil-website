import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "./kit/Reveal";
import Marker from "./kit/Marker";
import SectionHead from "./kit/SectionHead";
import { localizedPath } from "@/lib/i18n/routes";
import { pick } from "@/lib/i18n/pick";

// Hrefs are French paths; localizedPath() gives the English ones.
const commercialTags = [
  ["Génération de leads B2B", "/services/generation-leads-b2b"],
  ["Téléprospection", "/services/teleprospection-b2b"],
  ["Prise de rendez-vous qualifiés", "/services/prise-rendez-vous-b2b"],
  ["Prospection commerciale", "/services/prospection-commerciale-externalisee"],
  ["Outbound marketing", "/services/outbound-marketing-b2b"],
  ["Cold emailing", "/services/campagnes-email-sms-b2b"],
  // Formerly in a separate « Toutes nos expertises en détail » list, merged
  // here so each service is listed once on the home page.
  ["Qualification de leads", "/services/qualification-leads-b2b"],
  ["Fichier de prospection B2B", "/services/fichier-prospection-b2b"],
  ["Force de vente externalisée", "/services/vente-marque-blanche"],
];

// Digital is presented as what turns prospecting into signed clients
// (owner decision, 2026-12-15), not as a separate web agency catalogue.
const digitalTags = [
  ["Landing pages et sites qui convertissent", "/services/digital/sites-web-ecommerce"],
  ["CRM et automatisation des relances", "/services/digital/developpement-automatisation"],
  ["Google Ads et Social Ads", "/services/digital/seo-acquisition"],
  ["Référencement naturel (SEO)", "/services/digital/seo-acquisition"],
  ["Stratégie digitale", "/services/digital/strategie-digitale"],
  ["IA personnalisée", "/services/digital/developpement-automatisation"],
];

const COPY = {
  fr: {
    commercialTags,
    digitalTags,
    title: (
      <>
        Nos services B2B pour générer des leads <Marker>qualifiés</Marker>
      </>
    ),
    intro: (
      <>
        Prospection commerciale, téléprospection et outbound marketing : des
        solutions complètes pour remplir votre pipeline commercial en
        France.
      </>
    ),
    commercialTitle: "Commercial",
    commercialLine: "Une croissance mesurable, du digital à la vente.",
    commercialCta: "Nos solutions de prospection B2B",
    digitalTitle: "Digital",
    digitalLine:
      "Le relais de votre prospection : chaque contact obtenu trouve une page, un suivi et une relance.",
    digitalCta: "Le digital au service de vos ventes",
  },
  en: {
    commercialTags: [
      ["B2B lead generation", "/services/generation-leads-b2b"],
      ["Telemarketing", "/services/teleprospection-b2b"],
      ["Qualified appointment setting", "/services/prise-rendez-vous-b2b"],
      ["Sales prospecting", "/services/prospection-commerciale-externalisee"],
      ["Outbound marketing", "/services/outbound-marketing-b2b"],
      ["Cold emailing", "/services/campagnes-email-sms-b2b"],
      ["Lead qualification", "/services/qualification-leads-b2b"],
      ["B2B prospect database", "/services/fichier-prospection-b2b"],
      ["Outsourced sales force", "/services/vente-marque-blanche"],
    ],
    digitalTags: [
      ["Landing pages and websites that convert", "/services/digital/sites-web-ecommerce"],
      ["CRM and follow-up automation", "/services/digital/developpement-automatisation"],
      ["Google Ads and Social Ads", "/services/digital/seo-acquisition"],
      ["Search engine optimization (SEO)", "/services/digital/seo-acquisition"],
      ["Digital strategy", "/services/digital/strategie-digitale"],
      ["Custom AI", "/services/digital/developpement-automatisation"],
    ],
    title: (
      <>
        Our B2B services to generate <Marker>qualified</Marker> leads
      </>
    ),
    intro: (
      <>
        Sales prospecting, telemarketing and outbound marketing: complete
        solutions to fill your sales pipeline in France.
      </>
    ),
    commercialTitle: "Sales",
    commercialLine: "Measurable growth, from digital to sales.",
    commercialCta: "Our B2B prospecting solutions",
    digitalTitle: "Digital",
    digitalLine:
      "The relay for your prospecting: every contact you win finds a page, a follow-up and a reminder.",
    digitalCta: "Digital in service of your sales",
  },
};

function Pole({ tone, title, line, tags, href, cta, className, delay, locale }) {
  const onInk = tone === "ink";
  return (
    <Reveal
      variant="focus"
      delay={delay}
      className={`flex min-h-[560px] flex-col rounded-[22px] p-7 md:p-10 ${
        onInk ? "bg-[#0D332B] text-[#F7FAF8]" : "bg-[#F6F7F4] text-[#0D332B] ring-1 ring-[#0D332B]/12"
      } ${className}`}
    >
      <h3 className="font-heading text-[clamp(3rem,6.4vw,6rem)] font-semibold leading-[0.92] tracking-[-0.05em]">
        {title}
      </h3>
      <p
        className={`mt-5 max-w-[26ch] text-lg leading-snug md:text-2xl ${
          onInk ? "text-[#CFDDD7]" : "text-[#2C4640]"
        }`}
      >
        {line}
      </p>

      <ul className={`mt-auto pt-12 ${onInk ? "border-white/12" : "border-[#0D332B]/14"}`}>
        {tags.map(([label, to]) => (
          <li key={label + to}>
            <Link
              href={localizedPath(to, locale)}
              className={`ledger-row group flex items-center justify-between gap-4 border-t px-1 py-3.5 text-base font-semibold tracking-[-0.015em] outline-none md:text-[17px] ${
                onInk
                  ? "on-ink border-white/12 focus-visible:ring-2 focus-visible:ring-[#B0FF5B]"
                  : "border-[#0D332B]/14 focus-visible:ring-2 focus-visible:ring-[#0D332B]"
              }`}
            >
              {label}
              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className={`shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                  onInk ? "text-[#B0FF5B]" : "text-[#0D332B]"
                }`}
              />
            </Link>
          </li>
        ))}
      </ul>

      <Link
        href={localizedPath(href, locale)}
        className={`group/btn mt-8 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full px-7 py-3 text-sm font-semibold tracking-[-0.01em] transition-colors duration-300 sm:w-auto sm:self-start ${
          onInk
            ? "bg-[#B0FF5B] text-[#0D332B] hover:bg-[#C8FF8D]"
            : "bg-[#0D332B] text-[#F7FAF8] hover:bg-[#1A4D43]"
        }`}
      >
        {cta}
        <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover/btn:translate-x-1" />
      </Link>
    </Reveal>
  );
}

const ServicesPoles = ({ locale = "fr" }) => {
  const t = pick(COPY, locale);
  return (
    <section className="bg-[#FCFDFC] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHead
            className="lg:col-span-8"
            title={t.title}
          />
          <Reveal
            as="p"
            delay={160}
            className="max-w-[46ch] text-lg leading-relaxed text-[#4E605B] lg:col-span-4 lg:pb-2"
          >
            {t.intro}
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-4 md:mt-20 md:grid-cols-12 lg:gap-5">
          <Pole
            tone="ink"
            title={t.commercialTitle}
            line={t.commercialLine}
            tags={t.commercialTags}
            href="/services/commercial"
            cta={t.commercialCta}
            locale={locale}
            className="md:col-span-7"
            delay={0}
          />
          <Pole
            tone="signal"
            title={t.digitalTitle}
            line={t.digitalLine}
            tags={t.digitalTags}
            href="/services/digital"
            cta={t.digitalCta}
            locale={locale}
            className="md:col-span-5"
            delay={120}
          />
        </div>

      </div>
    </section>
  );
};

export default ServicesPoles;
