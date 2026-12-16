"use client";

import { ClosingCta } from "../../kit";
import { useBooking } from "../../../context/BookingContext";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pick } from "@/lib/i18n/pick";
import { localizedPath } from "@/lib/i18n/routes";
import { DigitalBento } from "./DigitalBento";
import { DigitalHero } from "./DigitalHero";
import { DigitalProcess } from "./DigitalProcess";
import { DigitalTechStack } from "./DigitalTechStack";

const COPY = {
  fr: {
    ctaTitle: "Donnez une direction claire à votre prochain projet digital.",
    ctaIntro:
      "Découvrez les formats d'accompagnement adaptés à votre objectif, à votre équipe et à votre niveau de maturité.",
    offers: "Voir les offres",
    bookCall: "Planifier un appel",
  },
  en: {
    ctaTitle: "Give your next digital project a clear direction.",
    ctaIntro:
      "Explore the engagement formats suited to your goal, your team and your level of maturity.",
    offers: "See our offers",
    bookCall: "Book a call",
  },
};

export function DigitalClientPage({ children }) {
  const { openBooking } = useBooking();
  const locale = useLocale();
  const t = pick(COPY, locale);

  return (
    <main className="min-h-[100dvh] w-full max-w-[100vw] overflow-x-clip bg-[#F6F7F4] text-[#0D332B]">
      <DigitalHero />
      <DigitalTechStack locale={locale} />
      <DigitalBento locale={locale} />
      <DigitalProcess locale={locale} />

      {/* Partie éditoriale longue (voir ServiceLongForm) */}
      {children}

      <ClosingCta
        title={t.ctaTitle}
        intro={t.ctaIntro}
        primary={{ label: t.offers, href: localizedPath("/offres", locale) }}
        secondary={{ label: t.bookCall, onClick: openBooking }}
      />
    </main>
  );
}
