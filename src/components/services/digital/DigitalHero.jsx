"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHero } from "../../kit";
import MagneticButton from "../../ui/MagneticButton";
import { useBooking } from "../../../context/BookingContext";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pick } from "@/lib/i18n/pick";
import { localizedPath } from "@/lib/i18n/routes";

const COPY = {
  fr: {
    title: "Agence digitale B2B pour soutenir votre croissance",
    crumbServices: "Services",
    crumbDigital: "Digital",
    intro:
      "Stratégie, sites web, acquisition et automatisation pour faire de chaque point de contact un levier de croissance.",
    imageAlt: "L'équipe digitale de Suzali Conseil au travail",
    bookCall: "Planifier un appel",
    expertises: "Voir nos expertises",
  },
  en: {
    title: "B2B digital agency to support your growth",
    crumbServices: "Services",
    crumbDigital: "Digital",
    intro:
      "Strategy, websites, acquisition and automation to turn every touchpoint into a growth lever.",
    imageAlt: "The Suzali Conseil digital team at work",
    bookCall: "Book a call",
    expertises: "See our expertise",
  },
};

export function DigitalHero() {
  const { openBooking } = useBooking();
  const locale = useLocale();
  const t = pick(COPY, locale);

  return (
    <PageHero
      title={t.title}
      breadcrumbs={[
        { label: t.crumbServices, href: localizedPath("/services", locale) },
        { label: t.crumbDigital, href: localizedPath("/services/digital", locale) },
      ]}
      intro={t.intro}
      image="/images/equipeweb.png"
      imageAlt={t.imageAlt}
      imagePosition="68% center"
      actions={
        <>
          <MagneticButton onClick={openBooking} variant="primary" className="w-full sm:w-auto">
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              {t.bookCall}
              <ArrowRight size={18} aria-hidden="true" />
            </span>
          </MagneticButton>
          <MagneticButton href="#expertises" variant="outline-light" className="w-full sm:w-auto">
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              {t.expertises}
              <ArrowUpRight size={17} aria-hidden="true" />
            </span>
          </MagneticButton>
        </>
      }
    />
  );
}
