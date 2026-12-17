"use client";

import { ArrowRight } from "lucide-react";
import { PageHero } from "../../../kit";
import MagneticButton from "../../../ui/MagneticButton";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pick } from "@/lib/i18n/pick";
import { localizedPath } from "@/lib/i18n/routes";

const COPY = {
  fr: {
    stats: [
      { label: "Diagnostic", value: "Offert", desc: "Avant tout engagement" },
      { label: "Méthode", value: "4 étapes", desc: "Du diagnostic au pilotage" },
      { label: "Pôles", value: "2", desc: "Commercial et digital" },
      { label: "Expertise", value: "360°", desc: "Tech, Mkg, Sales" },
    ],
    title: "Conseil en stratégie marketing digitale B2B",
    crumbs: ["Services", "Digital", "Stratégie digitale"],
    intro: (
      <p>
        Nous aidons les PME et ETI à <strong>sécuriser leur croissance</strong>{" "}
        par le digital. Audit de performance, roadmap stratégique et pilotage
        ROIste. Ne laissez pas vos concurrents prendre l&apos;avantage
        technologique.
      </p>
    ),
    audit: "Auditer ma maturité digitale",
    method: "Découvrir notre méthode",
  },
  en: {
    stats: [
      { label: "Diagnostic", value: "Free", desc: "Before any commitment" },
      { label: "Method", value: "4 steps", desc: "From diagnostic to steering" },
      { label: "Divisions", value: "2", desc: "Sales and digital" },
      { label: "Expertise", value: "360°", desc: "Tech, Mktg, Sales" },
    ],
    title: "B2B digital marketing strategy consulting",
    crumbs: ["Services", "Digital", "Digital strategy"],
    intro: (
      <p>
        We help SMEs and mid-sized companies <strong>secure their growth</strong>{" "}
        through digital. Performance audit, strategic roadmap and ROI-driven
        steering. Don&apos;t let your competitors take the technological
        lead.
      </p>
    ),
    audit: "Audit my digital maturity",
    method: "Discover our method",
  },
};

export default function StrategieHero() {
  const locale = useLocale();
  const t = pick(COPY, locale);
  return (
    <PageHero
      title={t.title}
      breadcrumbs={[
        { label: t.crumbs[0], href: localizedPath("/services", locale) },
        { label: t.crumbs[1], href: localizedPath("/services/digital", locale) },
        { label: t.crumbs[2], href: localizedPath("/services/digital/strategie-digitale", locale) },
      ]}
      intro={t.intro}
      actions={
        <>
          <MagneticButton href={localizedPath("/contact", locale)} variant="primary" className="w-full sm:w-auto">
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              {t.audit}
              <ArrowRight size={18} aria-hidden="true" />
            </span>
          </MagneticButton>
          <MagneticButton href="#methodologie" variant="outline-light" className="w-full sm:w-auto">
            {t.method}
          </MagneticButton>
        </>
      }
    >
      {/* The figures, kept quiet: a hairline ledger, not a stat wall. */}
      <dl
        className="hero-focus mt-12 grid max-w-[44rem] grid-cols-2 border-t border-white/12 md:grid-cols-4"
        style={{ "--rise-delay": "620ms" }}
      >
        {t.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col border-b border-white/12 py-5 pr-4 md:border-b-0">
            <dt className="order-2 mt-1 text-sm font-semibold text-[#CFDDD7]">{stat.label}</dt>
            <dd className="order-1 font-heading text-2xl font-semibold tabular-nums tracking-[-0.04em] text-[#F7FAF8]">
              {stat.value}
            </dd>
            <dd className="order-3 mt-0.5 font-mono text-[0.72rem] tracking-normal text-[#B9CBC4]">{stat.desc}</dd>
          </div>
        ))}
      </dl>
    </PageHero>
  );
}
