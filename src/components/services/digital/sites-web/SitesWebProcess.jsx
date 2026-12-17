"use client";

import { Reveal } from "../../../kit";
import { DigitalProcess } from "../DigitalProcess";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pick } from "@/lib/i18n/pick";

const COPY = {
  fr: {
    steps: [
      {
        title: "UX Workshop & Maquettage",
        description:
          "Définition des user flows et maquettes Figma haute-fidélité validées avec vous.",
      },
      {
        title: "Développement Front & Back",
        description:
          "Intégration pixel-perfect responsive et développement des fonctionnalités.",
      },
      {
        title: "Recette & Optimisation",
        description: "Tests sur différents terminaux, optimisation SEO et temps de chargement.",
      },
      {
        title: "Formation & Mise en Ligne",
        description:
          "Nous vous formons à l'admin (CMS) et assurons un lancement sans bug.",
      },
    ],
    title: "Design d'Exception, Code Robuste",
    intro: "Pas de templates tout faits. Nous créons des sites uniques qui reflètent votre ADN.",
    asideText: "et performance intégrés dès la conception",
  },
  en: {
    steps: [
      {
        title: "UX Workshop & Mockups",
        description:
          "Definition of user flows and high-fidelity Figma mockups approved with you.",
      },
      {
        title: "Front-End & Back-End Development",
        description:
          "Pixel-perfect responsive build and feature development.",
      },
      {
        title: "Testing & Optimization",
        description: "Testing on different devices, SEO and load time optimization.",
      },
      {
        title: "Training & Go-Live",
        description:
          "We train you on the admin (CMS) and ensure a bug-free launch.",
      },
    ],
    title: "Exceptional Design, Robust Code",
    intro: "No off-the-shelf templates. We create unique websites that reflect your DNA.",
    asideText: "and performance built in from the design stage",
  },
};

export default function SitesWebProcess() {
  const t = pick(COPY, useLocale());
  return (
    <DigitalProcess
      title={t.title}
      intro={t.intro}
      steps={t.steps}
      aside={
        <Reveal delay={220} className="mt-10 flex items-baseline gap-4 border-t border-[#0D332B]/14 pt-6">
          <span className="font-heading text-3xl font-semibold tabular-nums tracking-[-0.045em] text-[#0D332B]">
            SEO
          </span>
          <span className="text-[15px] text-[#4E605B]">{t.asideText}</span>
        </Reveal>
      }
    />
  );
}
