import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "./kit/Reveal";
import SectionHead from "./kit/SectionHead";
import { GROWTH_STANDARD } from "../../lib/offer-terms";
import { getOfferTermsEn } from "@/lib/i18n/offers-en";
import { localizedPath } from "@/lib/i18n/routes";
import { pick } from "@/lib/i18n/pick";

// Commitments a client can check in the first month, taken from the offers
// themselves (delays, pricing, reporting) rather than unmeasured percentages.
const STATS_FR = [
  {
    figure: "7 jours",
    title: "Du ciblage validé aux premiers appels",
    description:
      "Le fichier, les scripts et les séquences sont validés avec vous, puis la campagne démarre dans la semaine.",
    href: "/services/prospection-commerciale-externalisee",
  },
  {
    figure: GROWTH_STANDARD.perRdv,
    title: `HT ${GROWTH_STANDARD.perRdvLabel}, en plus du forfait`,
    description: `Offre ${GROWTH_STANDARD.name} : ${GROWTH_STANDARD.line}. La part variable ne s'applique qu'aux rendez-vous validés selon vos critères.`,
    href: "/services/prise-rendez-vous-b2b",
  },
  {
    figure: "4 canaux",
    title: "Dans une même séquence",
    description:
      "Téléphone, email, SMS et LinkedIn pilotés ensemble, et suivis contact par contact dans SuzaLink CRM.",
    href: "/services/outbound-marketing-b2b",
  },
  {
    figure: "Hebdo",
    title: "Un point et un reporting chaque semaine",
    description:
      "Appels passés, contacts joints, rendez-vous posés, objections entendues : le point hebdomadaire vous les présente.",
    href: "/services/generation-leads-b2b",
  },
];

const GROWTH_EN = getOfferTermsEn().GROWTH_STANDARD;
const STATS_EN = [
  {
    figure: "7 days",
    title: "From validated targeting to the first calls",
    description:
      "The database, the scripts and the sequences are validated with you, then the campaign starts within the week.",
    href: localizedPath("/services/prospection-commerciale-externalisee", "en"),
  },
  {
    figure: GROWTH_EN.perRdv,
    title: `excl. VAT ${GROWTH_EN.perRdvLabel}, on top of the flat fee`,
    description: `${GROWTH_EN.name} offer: ${GROWTH_EN.line}. The variable part only applies to meetings validated against your criteria.`,
    href: localizedPath("/services/prise-rendez-vous-b2b", "en"),
  },
  {
    figure: "4 channels",
    title: "In a single sequence",
    description:
      "Phone, email, SMS and LinkedIn run together, and tracked contact by contact in SuzaLink CRM.",
    href: localizedPath("/services/outbound-marketing-b2b", "en"),
  },
  {
    figure: "Weekly",
    title: "A review meeting and a report every week",
    description:
      "Calls made, contacts reached, meetings booked, objections heard: the weekly review meeting presents them to you.",
    href: localizedPath("/services/generation-leads-b2b", "en"),
  },
];

const COPY = {
  fr: {
    stats: STATS_FR,
    title: "Ce que vous pouvez vérifier dès le premier mois.",
    intro:
      "Pas de pourcentage impossible à contrôler : un délai, un prix et un suivi écrits dans chaque mission.",
  },
  en: {
    stats: STATS_EN,
    title: "What you can check from the very first month.",
    intro:
      "No percentage you cannot verify: a lead time, a price and a follow-up written into every engagement.",
  },
};

/* Results read as a ledger, one line per gain, instead of a bento of tiles. */
const Results = ({ locale = "fr" }) => {
  const t = pick(COPY, locale);
  return (
    <section className="bg-[#07221D] py-24 text-[#F7FAF8] md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead
          tone="ink"
          className="max-w-4xl"
          title={<>{t.title}</>}
          intro={t.intro}
        />

        <ul className="mt-16 border-b border-white/12 md:mt-20">
          {t.stats.map((stat, idx) => (
            <Reveal as="li" key={stat.href} delay={idx * 70}>
              <Link
                href={stat.href}
                className="ledger-row on-ink group grid grid-cols-1 items-baseline gap-4 border-t border-white/12 px-1 py-9 outline-none focus-visible:ring-2 focus-visible:ring-[#B0FF5B] md:grid-cols-[minmax(19rem,auto)_minmax(0,1fr)_minmax(0,1.1fr)_2.5rem] md:gap-10 md:py-11"
              >
                <span className="font-heading text-[clamp(2.8rem,5vw,4.6rem)] font-semibold leading-none tracking-[-0.05em] text-[#F7FAF8] tabular-nums">
                  {stat.figure}
                </span>
                <h3 className="font-heading text-2xl font-semibold leading-tight tracking-[-0.035em] md:text-[1.75rem]">
                  {stat.title}
                </h3>
                <p className="max-w-[44ch] text-base leading-relaxed text-[#B9CBC4] md:text-lg">
                  {stat.description}
                </p>
                <ArrowUpRight
                  size={22}
                  aria-hidden="true"
                  className="hidden self-center text-[#B0FF5B] transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 md:block"
                />
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Results;
