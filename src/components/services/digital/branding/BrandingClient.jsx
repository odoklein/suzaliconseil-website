"use client";

import BrandingHero from "./BrandingHero";
import BrandingServices from "./BrandingServices";
import BrandingPhilosophy from "./BrandingPhilosophy";
import { ClosingCta } from "../../../kit";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pick } from "@/lib/i18n/pick";
import { localizedPath } from "@/lib/i18n/routes";

const COPY = {
  fr: {
    title: "Révélez le potentiel de votre marque",
    intro:
      "Votre image actuelle reflète-t-elle vraiment la qualité de vos services ? Si la réponse est non, parlons-en.",
    primary: "Booking direction artistique",
    slotLabel: "Direction artistique",
    slotMeta: "sur rendez-vous",
  },
  en: {
    title: "Unlock your brand's potential",
    intro:
      "Does your current image truly reflect the quality of your services? If the answer is no, let's talk.",
    primary: "Book an art direction session",
    slotLabel: "Art direction",
    slotMeta: "by appointment",
  },
};

export default function BrandingClient({ children }) {
  const locale = useLocale();
  const t = pick(COPY, locale);
  return (
    <div className="w-full bg-[#F6F7F4]">
      <BrandingHero />
      <BrandingServices locale={locale} />
      <BrandingPhilosophy locale={locale} />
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
