"use client";

import MagneticButton from "../../../ui/MagneticButton";
import { PageHero } from "../../../kit";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pick } from "@/lib/i18n/pick";
import { localizedPath } from "@/lib/i18n/routes";

const COPY = {
  fr: {
    stack: ["Next.js 14", "Python / Django", "IA générative","AWS / Vercel", "n8n / Zapier"],
    title: "Développement web et automatisation IA sur mesure",
    crumbs: ["Services", "Digital", "Développement & automatisation"],
    intro: (
      <p>
        Transformez vos idées en actifs technologiques. De l&apos;application métier
        complexe à l&apos;automatisation de vos flux (RPA) par l&apos;Intelligence
        Artificielle.{" "}
        <strong>Code propre, scalable et sécurisé (&quot;Security by Design&quot;).</strong>
      </p>
    ),
    automate: "Automatiser mes processus",
    work: "Voir nos réalisations",
  },
  en: {
    stack: ["Next.js 14", "Python / Django", "Generative AI", "AWS / Vercel", "n8n / Zapier"],
    title: "Custom web development and AI automation",
    crumbs: ["Services", "Digital", "Development & automation"],
    intro: (
      <p>
        Turn your ideas into technology assets. From complex business
        applications to automating your workflows (RPA) with Artificial
        Intelligence.{" "}
        <strong>Clean, scalable and secure code (&quot;Security by Design&quot;).</strong>
      </p>
    ),
    automate: "Automate my processes",
    work: "See our work",
  },
};

export default function DevHero() {
  const locale = useLocale();
  const t = pick(COPY, locale);
  return (
    <PageHero
      title={t.title}
      breadcrumbs={[
        { label: t.crumbs[0], href: localizedPath("/services", locale) },
        { label: t.crumbs[1], href: localizedPath("/services/digital", locale) },
        {
          label: t.crumbs[2],
          href: localizedPath("/services/digital/developpement-automatisation", locale),
        },
      ]}
      intro={t.intro}
      meta={
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {t.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      }
      actions={
        <>
          <MagneticButton href={localizedPath("/contact", locale)} variant="primary" className="w-full sm:w-auto">
            {t.automate}
          </MagneticButton>
          <MagneticButton href="#solutions-tech" variant="outline-light" className="w-full sm:w-auto">
            {t.work}
          </MagneticButton>
        </>
      }
    />
  );
}
