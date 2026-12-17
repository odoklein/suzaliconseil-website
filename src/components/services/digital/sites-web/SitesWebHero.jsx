"use client";

import { ArrowRight } from "lucide-react";
import { PageHero } from "../../../kit";
import MagneticButton from "../../../ui/MagneticButton";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pick } from "@/lib/i18n/pick";
import { localizedPath } from "@/lib/i18n/routes";

const COPY = {
  fr: {
    proofs: [
      { title: "Core Web Vitals", desc: "Travaillés dès la maquette" },
      { title: "SEO Natif", desc: "Structure Opti." },
      { title: "Mobile First", desc: "UX Responsive" },
    ],
    title: "Création de sites web et e-commerce B2B",
    crumbs: ["Services", "Digital", "Sites web et e-commerce"],
    intro: (
      <p>
        Des expériences digitales d&apos;exception, conçues pour dominer
        Google et convertir vos visiteurs.
        <strong> Next.js, Shopify, React.</strong> Sans compromis sur le
        design ni la vitesse.
      </p>
    ),
    price: "Calculer le prix de mon site",
    work: "Voir nos réalisations",
  },
  en: {
    proofs: [
      { title: "Core Web Vitals", desc: "Worked on from the mockup" },
      { title: "Native SEO", desc: "Optimized structure" },
      { title: "Mobile First", desc: "Responsive UX" },
    ],
    title: "B2B website and e-commerce development",
    crumbs: ["Services", "Digital", "Websites and e-commerce"],
    intro: (
      <p>
        Exceptional digital experiences, designed to dominate
        Google and convert your visitors.
        <strong> Next.js, Shopify, React.</strong> No compromise on
        design or speed.
      </p>
    ),
    price: "Estimate the cost of my website",
    work: "See our work",
  },
};

export default function SitesWebHero() {
  const locale = useLocale();
  const t = pick(COPY, locale);
  return (
    <PageHero
      title={t.title}
      breadcrumbs={[
        { label: t.crumbs[0], href: localizedPath("/services", locale) },
        { label: t.crumbs[1], href: localizedPath("/services/digital", locale) },
        { label: t.crumbs[2], href: localizedPath("/services/digital/sites-web-ecommerce", locale) },
      ]}
      intro={t.intro}
      actions={
        <>
          <MagneticButton href={localizedPath("/contact", locale)} variant="primary" className="w-full sm:w-auto">
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              {t.price}
              <ArrowRight size={18} aria-hidden="true" />
            </span>
          </MagneticButton>
          <MagneticButton href="#portfolio" variant="outline-light" className="w-full sm:w-auto">
            {t.work}
          </MagneticButton>
        </>
      }
    >
      <ul
        className="hero-focus mt-12 grid max-w-[40rem] border-t border-white/12 sm:grid-cols-3"
        style={{ "--rise-delay": "620ms" }}
      >
        {t.proofs.map((item) => (
          <li key={item.title} className="border-b border-white/12 py-4 pr-4 sm:border-b-0 sm:py-5">
            <span className="block text-base font-semibold tracking-[-0.02em] text-[#F7FAF8]">
              {item.title}
            </span>
            <span className="mt-1 block font-mono text-[0.72rem] tracking-normal text-[#B9CBC4]">
              {item.desc}
            </span>
          </li>
        ))}
      </ul>
    </PageHero>
  );
}
