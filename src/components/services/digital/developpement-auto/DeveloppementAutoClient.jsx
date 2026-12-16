"use client";

import DevHero from "./DevHero";
import DevSolutions from "./DevSolutions";
import DevMethodology from "./DevMethodology";
import { ClosingCta } from "../../../kit";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pick } from "@/lib/i18n/pick";
import { localizedPath } from "@/lib/i18n/routes";

const COPY = {
  fr: {
    title: "Prêt à passer au stade supérieur ?",
    intro:
      "Discutez faisabilité technique avec notre CTO. Nous transformons vos contraintes métiers en opportunités digitales.",
    primary: "Consultation technique offerte",
    slotLabel: "Consultation technique",
    slotMeta: "offerte",
  },
  en: {
    title: "Ready to take it to the next level?",
    intro:
      "Discuss technical feasibility with our CTO. We turn your business constraints into digital opportunities.",
    primary: "Free technical consultation",
    slotLabel: "Technical consultation",
    slotMeta: "free",
  },
};

export default function DeveloppementAutoClient({ children }) {
  const locale = useLocale();
  const t = pick(COPY, locale);
  return (
    <div className="w-full bg-[#F6F7F4]">
      <DevHero />
      <DevSolutions locale={locale} />
      <DevMethodology locale={locale} />
      {/* Partie éditoriale longue (voir ServiceLongForm) */}
      {children}

      <ClosingCta
        title={t.title}
        intro={t.intro}
        primary={{ label: t.primary, href: localizedPath("/contact", locale) }}
        slotLabel={t.slotLabel}
        slotMeta={t.slotMeta}
      />
    </div>
  );
}
