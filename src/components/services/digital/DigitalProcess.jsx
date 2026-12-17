import { MethodSection } from "../../kit";
import { pick } from "@/lib/i18n/pick";

const COPY = {
  fr: {
    title: "Une méthode qui garde le cap.",
    intro:
      "Un projet digital devient utile lorsqu'il avance avec les équipes, les contraintes opérationnelles et les objectifs de vente.",
    steps: [
      {
        title: "Cadrer",
        description:
          "Nous partons de votre objectif, de vos contraintes et de ce qui existe déjà.",
      },
      {
        title: "Concevoir",
        description:
          "Nous traduisons les priorités en parcours, messages, outils et livrables concrets.",
      },
      {
        title: "Déployer",
        description:
          "Un premier périmètre utile permet d'avancer rapidement et de mesurer ce qui compte.",
      },
      {
        title: "Améliorer",
        description:
          "Nous suivons les retours et les données pour faire évoluer le dispositif avec vous.",
      },
    ],
  },
  en: {
    title: "A method that stays on course.",
    intro:
      "A digital project becomes useful when it moves forward with your teams, your operational constraints and your sales goals.",
    steps: [
      {
        title: "Scope",
        description:
          "We start from your goal, your constraints and what already exists.",
      },
      {
        title: "Design",
        description:
          "We turn priorities into concrete journeys, messages, tools and deliverables.",
      },
      {
        title: "Deploy",
        description:
          "A first useful scope lets us move quickly and measure what matters.",
      },
      {
        title: "Improve",
        description:
          "We track feedback and data to evolve the setup with you.",
      },
    ],
  },
};

/*
 * DigitalProcess - the method chapter for the digital pages (kit
 * MethodSection). Defaults to the digital hub's method; sub-pages pass their
 * own steps, and `aside` renders under the heading. `locale` picks the
 * default copy ("en" on /en pages).
 */
export function DigitalProcess({
  id,
  title,
  intro,
  steps,
  aside,
  className = "bg-[#F6F7F4]",
  locale = "fr",
}) {
  const t = pick(COPY, locale);
  title ??= t.title;
  intro ??= t.intro;
  steps ??= t.steps;
  const ground = className.match(/bg-\[#[0-9A-Fa-f]{6}\]/)?.[0] ?? "bg-[#F6F7F4]";
  return (
    <MethodSection id={id} title={title} intro={intro} steps={steps} className={className} ground={ground}>
      {aside}
    </MethodSection>
  );
}
