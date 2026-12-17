"use client";

import SeoHero from "./SeoHero";
import SeoChannels from "./SeoChannels";
import SeoResults from "./SeoResults";
import { ClosingCta } from "../../../kit";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pick } from "@/lib/i18n/pick";
import { localizedPath } from "@/lib/i18n/routes";

const COPY = {
  fr: {
    title: "Combien de clients perdez-vous chaque jour ?",
    intro:
      "Demandez votre audit de visibilité gratuit. Nous analysons votre site et celui de vos concurrents.",
    primary: "Obtenir mon audit gratuit",
    slotLabel: "Audit de visibilité",
    slotMeta: "gratuit",
  },
  en: {
    title: "How many customers are you losing every day?",
    intro:
      "Request your free visibility audit. We analyze your website and your competitors' websites.",
    primary: "Get my free audit",
    slotLabel: "Visibility audit",
    slotMeta: "free",
  },
};

export default function SeoAcquisitionClient({ children }) {
  const locale = useLocale();
  const t = pick(COPY, locale);
  return (
    <div className="w-full bg-[#F6F7F4]">
      <SeoHero />
      <SeoChannels locale={locale} />
      <SeoResults locale={locale} />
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
