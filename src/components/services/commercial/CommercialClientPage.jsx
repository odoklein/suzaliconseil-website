"use client";

import { ClosingCta } from "../../kit";
import { CommercialHero } from "./CommercialHero";
import { CommercialProcess } from "./CommercialProcess";
import { CommercialServicesList } from "./CommercialServicesList";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { localizedPath } from "@/lib/i18n/routes";
import { pick } from "@/lib/i18n/pick";

const COPY = {
  fr: {
    closingTitle: "Prêt à faire décoller vos ventes ?",
    closingIntro: "Parlons de vos objectifs et construisons ensemble votre stratégie de croissance.",
    closingCta: "Parler à un expert",
  },
  en: {
    closingTitle: "Ready to get your sales off the ground?",
    closingIntro: "Let's talk about your goals and build your growth strategy together.",
    closingCta: "Talk to an expert",
  },
};

export function CommercialClientPage({ children }) {
  const locale = useLocale();
  const t = pick(COPY, locale);
  return (
    <main className="w-full overflow-x-clip bg-[#F6F7F4] text-[#0D332B]">
      <CommercialHero locale={locale} />
      <CommercialServicesList />
      <CommercialProcess />

      {/* Partie éditoriale longue (voir ServiceLongForm) */}
      {children}

      <ClosingCta
        title={t.closingTitle}
        intro={t.closingIntro}
        primary={{ label: t.closingCta, href: localizedPath("/contact", locale) }}
      />
    </main>
  );
}
