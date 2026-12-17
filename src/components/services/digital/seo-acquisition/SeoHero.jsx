"use client";

import MagneticButton from "../../../ui/MagneticButton";
import { PageHero } from "../../../kit";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pick } from "@/lib/i18n/pick";
import { localizedPath } from "@/lib/i18n/routes";

const COPY = {
  fr: {
    kpis: [
      { value: "6 leviers", label: "Du SEO technique à la conversion" },
      { value: "SEO + Ads", label: "Organique et payant pilotés ensemble" },
      { value: "Audit", label: "Gratuit, avant tout engagement" },
    ],
    title: "Agence d'acquisition digitale B2B : SEO et Google Ads",
    crumbs: ["Services", "Digital", "Acquisition digitale et SEO"],
    intro: (
      <p>
        Fini le trafic inutile. Nous ciblons vos clients idéaux par{" "}
        <strong>SEO technique</strong>, <strong>Google Ads (SEA)</strong> et{" "}
        <strong>Social Ads</strong>. Objectif unique&nbsp;:{" "}
        <strong>Maximiser votre ROI chaque mois.</strong>
      </p>
    ),
    audit: "Lancer mon audit d'acquisition",
    levers: "Nos leviers de performance",
  },
  en: {
    kpis: [
      { value: "6 levers", label: "From technical SEO to conversion" },
      { value: "SEO + Ads", label: "Organic and paid managed together" },
      { value: "Audit", label: "Free, before any commitment" },
    ],
    title: "B2B digital acquisition agency: SEO and Google Ads",
    crumbs: ["Services", "Digital", "Digital acquisition and SEO"],
    intro: (
      <p>
        No more useless traffic. We target your ideal customers through{" "}
        <strong>technical SEO</strong>, <strong>Google Ads (SEA)</strong> and{" "}
        <strong>Social Ads</strong>. One single goal:{" "}
        <strong>Maximize your ROI every month.</strong>
      </p>
    ),
    audit: "Start my acquisition audit",
    levers: "Our performance levers",
  },
};

export default function SeoHero() {
  const locale = useLocale();
  const t = pick(COPY, locale);
  return (
    <PageHero
      title={t.title}
      breadcrumbs={[
        { label: t.crumbs[0], href: localizedPath("/services", locale) },
        { label: t.crumbs[1], href: localizedPath("/services/digital", locale) },
        { label: t.crumbs[2], href: localizedPath("/services/digital/seo-acquisition", locale) },
      ]}
      intro={t.intro}
      actions={
        <>
          <MagneticButton href={localizedPath("/contact", locale)} variant="primary" className="w-full sm:w-auto">
            {t.audit}
          </MagneticButton>
          <MagneticButton href="#canaux" variant="outline-light" className="w-full sm:w-auto">
            {t.levers}
          </MagneticButton>
        </>
      }
    >
      <dl
        className="hero-focus mt-12 grid max-w-[36rem] grid-cols-3 gap-4 border-t border-white/12 pt-6"
        style={{ "--rise-delay": "620ms" }}
      >
        {t.kpis.map((kpi) => (
          <div key={kpi.label} className="flex min-w-0 flex-col-reverse">
            <dt className="mt-2 text-sm text-[#B9CBC4]">{kpi.label}</dt>
            <dd className="font-heading text-[1.6rem] font-semibold leading-none tracking-[-0.04em] text-[#F7FAF8] tabular-nums md:text-[1.9rem]">
              {kpi.value}
            </dd>
          </div>
        ))}
      </dl>
    </PageHero>
  );
}
