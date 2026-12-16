import { LedgerList, SectionHead } from "../../../kit";
import { pick } from "@/lib/i18n/pick";

const COPY = {
  fr: {
    services: [
      {
        title: "Identité Visuelle & Logo",
        description:
          "Création de logotypes vectoriels uniques, pensés pour le digital et le print. Une signature visuelle qui ne ressemble à aucune autre.",
        meta: "Singularité",
      },
      {
        title: "Plateforme de Marque",
        description:
          "Définition de votre ADN : Mission, Vision, Valeurs, Tonalité. Le socle stratégique indispensable avant tout design.",
        meta: "Sens",
      },
      {
        title: "Charte Graphique Complète",
        description:
          "Règles d'utilisation, palettes couleurs, typographies, iconographie. Le manuel pour garantir la cohérence de votre marque partout.",
        meta: "Cohérence",
      },
      {
        title: "Design System UI",
        description:
          "Bibliothèque de composants atomiques pour vos produits digitaux (SaaS, App). Scalabilité et maintenabilité maximales.",
        meta: "Scalabilité",
      },
      {
        title: "Supports Marketing & Print",
        description:
          "Déclinaison de votre identité sur tous les supports : cartes de visite, brochures, kakémonos, présentations investisseurs.",
        meta: "Déclinaison",
      },
      {
        title: "Direction Artistique 360",
        description:
          "Supervision globale de votre image. Shootings photo, vidéos, motion design. Nous gardons le cap esthétique.",
        meta: "Vision",
      },
    ],
    title: "Une marque forte vaut plus qu'un millier de mots",
    intro: (
      <>
        Dans un monde saturé d&apos;images, l&apos;indifférence est le pire des dangers.{" "}
        <strong className="font-semibold text-[#0D332B]">
          Votre identité visuelle est votre premier levier de confiance.
        </strong>
      </>
    ),
  },
  en: {
    services: [
      {
        title: "Visual Identity & Logo",
        description:
          "Creation of unique vector logos, designed for digital and print. A visual signature unlike any other.",
        meta: "Uniqueness",
      },
      {
        title: "Brand Platform",
        description:
          "Defining your DNA: Mission, Vision, Values, Tone of voice. The essential strategic foundation before any design.",
        meta: "Meaning",
      },
      {
        title: "Complete Brand Style Guide",
        description:
          "Usage rules, color palettes, typefaces, iconography. The manual that keeps your brand consistent everywhere.",
        meta: "Consistency",
      },
      {
        title: "UI Design System",
        description:
          "A library of atomic components for your digital products (SaaS, App). Maximum scalability and maintainability.",
        meta: "Scalability",
      },
      {
        title: "Marketing & Print Materials",
        description:
          "Your identity rolled out across every medium: business cards, brochures, roll-up banners, investor presentations.",
        meta: "Roll-out",
      },
      {
        title: "360 Art Direction",
        description:
          "Overall supervision of your image. Photo shoots, videos, motion design. We keep the aesthetic on course.",
        meta: "Vision",
      },
    ],
    title: "A strong brand is worth more than a thousand words",
    intro: (
      <>
        In a world saturated with images, indifference is the greatest danger.{" "}
        <strong className="font-semibold text-[#0D332B]">
          Your visual identity is your first lever of trust.
        </strong>
      </>
    ),
  },
};

/* locale: passed by BrandingClient ("en" on /en pages). */
export default function BrandingServices({ locale = "fr" }) {
  const t = pick(COPY, locale);
  return (
    <section id="portfolio" className="scroll-mt-24 bg-[#F6F7F4] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead
          size="md"
          className="max-w-4xl"
          title={t.title}
          intro={t.intro}
        />

        <LedgerList items={t.services} className="mt-16 md:mt-20" />
      </div>
    </section>
  );
}
