"use client";

import { Marker, MethodRail, SectionHead } from "../../kit";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pick } from "@/lib/i18n/pick";

const COPY = {
  fr: {
    steps: [
      {
        title: "Immersion & Ciblage",
        description:
          "Nous analysons votre marché, affinons votre ICP (Ideal Customer Profile) et construisons des fichiers de prospection ultra-qualifiés.",
      },
      {
        title: "Setup Commercial",
        description:
          "Création des scripts de vente, configuration du CRM et mise en place des outils d'automation pour un lancement efficace.",
      },
      {
        title: "Chasse & Prospection",
        description:
          "Nos Business Developers contactent vos prospects (Appels, Emails, LinkedIn) pour décrocher des opportunités et qualifier les leads.",
      },
      {
        title: "Closing & Scale",
        description:
          "Transformation des leads en clients signés, analyse des KPI et montée en puissance des campagnes pour maximiser le CA.",
      },
    ],
    title: (
      <>
        Notre <Marker>méthode</Marker> de prospection B2B
      </>
    ),
    intro: "Une approche structurée et éprouvée pour garantir des résultats concrets.",
  },
  en: {
    steps: [
      {
        title: "Immersion & Targeting",
        description:
          "We analyze your market, refine your ICP (Ideal Customer Profile) and build highly qualified prospect databases.",
      },
      {
        title: "Sales Setup",
        description:
          "Creation of sales scripts, CRM configuration and set-up of automation tools for an effective launch.",
      },
      {
        title: "Hunting & Prospecting",
        description:
          "Our Business Developers contact your prospects (calls, emails, LinkedIn) to secure opportunities and qualify leads.",
      },
      {
        title: "Closing & Scale",
        description:
          "Turning leads into signed customers, analyzing KPIs and scaling up campaigns to maximize revenue.",
      },
    ],
    title: (
      <>
        Our B2B prospecting <Marker>method</Marker>
      </>
    ),
    intro: "A structured, proven approach to ensure concrete results.",
  },
};

export function CommercialProcess() {
  const t = pick(COPY, useLocale());
  return (
    <section
      aria-labelledby="commercial-process-heading"
      className="border-t border-[#0D332B]/10 bg-[#F6F7F4] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="h-fit lg:sticky lg:top-32 lg:col-span-5">
            <SectionHead
              size="md"
              title={
                <span id="commercial-process-heading">{t.title}</span>
              }
              intro={t.intro}
            />
          </div>
          <div className="lg:col-span-7">
            <MethodRail steps={t.steps} ground="bg-[#F6F7F4]" />
          </div>
        </div>
      </div>
    </section>
  );
}
