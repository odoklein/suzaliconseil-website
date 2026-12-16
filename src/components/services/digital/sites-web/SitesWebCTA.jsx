"use client";

import { ClosingCta } from "../../../kit";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pick } from "@/lib/i18n/pick";
import { localizedPath } from "@/lib/i18n/routes";

const COPY = {
  fr: {
    title: "Prêt à avoir un site qui vend ?",
    intro:
      "Demandez votre devis gratuit dès aujourd'hui. Réponse sous 24h ouvrées avec une estimation précise.",
    primary: "Lancer mon projet web",
    slotLabel: "Devis gratuit",
    slotMeta: "Réponse sous 24h",
  },
  en: {
    title: "Ready for a website that sells?",
    intro:
      "Request your free quote today. Reply within 24 business hours with a precise estimate.",
    primary: "Start my web project",
    slotLabel: "Free quote",
    slotMeta: "Reply within 24h",
  },
};

export default function SitesWebCTA() {
  const locale = useLocale();
  const t = pick(COPY, locale);
  return (
    <ClosingCta
      title={t.title}
      intro={t.intro}
      primary={{ label: t.primary, href: localizedPath("/contact", locale) }}
      slotLabel={t.slotLabel}
      slotMeta={t.slotMeta}
    />
  );
}
