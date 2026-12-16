"use client";

import MagneticButton from "../../../ui/MagneticButton";
import { PageHero } from "../../../kit";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pick } from "@/lib/i18n/pick";
import { localizedPath } from "@/lib/i18n/routes";

const COPY = {
  fr: {
    attributes: ["Élégance", "Cohérence", "Impact", "Intemporalité"],
    title: "Branding et identité visuelle B2B",
    crumbs: ["Services", "Digital", "Branding et identité visuelle"],
    intro: (
      <p>
        Donnez à votre entreprise l&apos;image qu&apos;elle mérite.{" "}
        <strong>Logos, Chartes Graphiques, Plateforme de Marque.</strong> Nous
        sculptons des identités mémorables qui fédèrent et convertissent
        instantanément.
      </p>
    ),
    audit: "Auditer mon image de marque",
    explore: "Explorer nos créations",
  },
  en: {
    attributes: ["Elegance", "Consistency", "Impact", "Timelessness"],
    title: "B2B branding and visual identity",
    crumbs: ["Services", "Digital", "Branding and visual identity"],
    intro: (
      <p>
        Give your company the image it deserves.{" "}
        <strong>Logos, Brand Style Guides, Brand Platform.</strong> We
        craft memorable identities that bring people together and convert
        instantly.
      </p>
    ),
    audit: "Audit my brand image",
    explore: "Explore our work",
  },
};

export default function BrandingHero() {
  const locale = useLocale();
  const t = pick(COPY, locale);
  return (
    <PageHero
      title={t.title}
      breadcrumbs={[
        { label: t.crumbs[0], href: localizedPath("/services", locale) },
        { label: t.crumbs[1], href: localizedPath("/services/digital", locale) },
        { label: t.crumbs[2], href: localizedPath("/services/digital/branding-identite", locale) },
      ]}
      intro={t.intro}
      actions={
        <>
          <MagneticButton href={localizedPath("/contact", locale)} variant="primary" className="w-full sm:w-auto">
            {t.audit}
          </MagneticButton>
          <MagneticButton href="#portfolio" variant="outline-light" className="w-full sm:w-auto">
            {t.explore}
          </MagneticButton>
        </>
      }
    >
      <ul
        className="hero-focus mt-12 flex max-w-[36rem] flex-wrap gap-x-6 gap-y-2 border-t border-white/12 pt-6 text-[15px] text-[#B9CBC4]"
        style={{ "--rise-delay": "620ms" }}
      >
        {t.attributes.map((a) => (
          <li key={a}>{a}</li>
        ))}
      </ul>
    </PageHero>
  );
}
