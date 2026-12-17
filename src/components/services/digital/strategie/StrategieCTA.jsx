"use client";

import { ClosingCta } from "../../../kit";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pick } from "@/lib/i18n/pick";
import { localizedPath } from "@/lib/i18n/routes";

const COPY = {
  fr: {
    title: "Ne laissez pas le hasard décider de votre avenir digital",
    intro: (
      <>
        Discutez avec un Directeur Conseil senior (pas un commercial) de vos
        enjeux de croissance. Diagnostic flash offert.
      </>
    ),
    primary: "Réserver mon échange stratégique",
    secondary: "Nous écrire sur WhatsApp",
    slotLabel: "Échange stratégique",
    slotMeta: "Diagnostic offert",
  },
  en: {
    title: "Don't leave your digital future to chance",
    intro: (
      <>
        Talk through your growth challenges with a senior Consulting Director
        (not a salesperson). Free quick diagnostic.
      </>
    ),
    primary: "Book my strategy session",
    secondary: "Message us on WhatsApp",
    slotLabel: "Strategy session",
    slotMeta: "Free diagnostic",
  },
};

export default function StrategieCTA() {
  const locale = useLocale();
  const t = pick(COPY, locale);
  return (
    <ClosingCta
      title={t.title}
      intro={t.intro}
      primary={{ label: t.primary, href: localizedPath("/contact", locale) }}
      secondary={{ label: t.secondary, href: "https://wa.me/33643638110" }}
      slotLabel={t.slotLabel}
      slotMeta={t.slotMeta}
    />
  );
}
