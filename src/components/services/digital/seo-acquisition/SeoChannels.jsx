import { LedgerList, Marker, SectionHead } from "../../../kit";
import { pick } from "@/lib/i18n/pick";

const COPY = {
  fr: {
    channels: [
      {
        title: "SEO Technique & Sémantique",
        description:
          "Audit complet : maillage interne, vitesse de chargement, cocons sémantiques. Nous rendons votre site irrésistible pour Google.",
        meta: "Top 3 Google",
      },
      {
        title: "Google Ads (SEA) Haute Perf",
        description:
          "Campagnes Search, Display et Shopping ultra-ciblées. Gestion des enchères et A/B testing quotidien pour réduire votre CPC.",
        meta: "Leads Immédiats",
      },
      {
        title: "Social Ads (Meta & LinkedIn)",
        description:
          "Ciblage démographique et comportemental précis. Retargeting dynamique pour convertir les visiteurs indécis.",
        meta: "Notoriété & Leads",
      },
      {
        title: "Content Marketing 2.0",
        description:
          "Stratégie éditoriale qui positionne votre marque en leader d'opinion. Articles de blog, livres blancs, études de cas.",
        meta: "Autorité",
      },
      {
        title: "Netlinking & E-Réputation",
        description:
          "Acquisition de backlinks de haute autorité via des partenariats médias et presse digitale.",
        meta: "Confiance",
      },
      {
        title: "Conversion (CRO) & Data",
        description:
          "Analyse des parcours utilisateurs (Heatmaps, GA4) pour transformer chaque visiteur en prospect qualifié.",
        meta: "Conversion Max",
      },
    ],
    title: (
      <>
        Être visible n&apos;est pas une option, c&apos;est une nécessité{" "}
        <Marker>vitale</Marker>
      </>
    ),
    intro: (
      <>
        Pour un grand nombre d&apos;acheteurs professionnels, la recherche en ligne est le point de
        départ d&apos;un projet.{" "}
        <strong className="font-semibold text-[#0D332B]">
          Être absent des premiers résultats, c&apos;est laisser cette demande à d&apos;autres.
        </strong>
      </>
    ),
  },
  en: {
    channels: [
      {
        title: "Technical & Semantic SEO",
        description:
          "Full audit: internal linking, load speed, topic clusters. We make your website irresistible to Google.",
        meta: "Google Top 3",
      },
      {
        title: "High-Performance Google Ads (SEA)",
        description:
          "Highly targeted Search, Display and Shopping campaigns. Bid management and daily A/B testing to lower your CPC.",
        meta: "Immediate Leads",
      },
      {
        title: "Social Ads (Meta & LinkedIn)",
        description:
          "Precise demographic and behavioral targeting. Dynamic retargeting to convert undecided visitors.",
        meta: "Awareness & Leads",
      },
      {
        title: "Content Marketing 2.0",
        description:
          "An editorial strategy that positions your brand as a thought leader. Blog articles, white papers, case studies.",
        meta: "Authority",
      },
      {
        title: "Link Building & Online Reputation",
        description:
          "Acquisition of high-authority backlinks through media partnerships and digital press.",
        meta: "Trust",
      },
      {
        title: "Conversion (CRO) & Data",
        description:
          "Analysis of user journeys (Heatmaps, GA4) to turn every visitor into a qualified prospect.",
        meta: "Max Conversion",
      },
    ],
    title: (
      <>
        Being visible isn&apos;t optional, it&apos;s a{" "}
        <Marker>vital</Marker> necessity
      </>
    ),
    intro: (
      <>
        For a large number of business buyers, online search is the starting
        point of a project.{" "}
        <strong className="font-semibold text-[#0D332B]">
          Missing from the top results means leaving that demand to others.
        </strong>
      </>
    ),
  },
};

/* locale: passed by SeoAcquisitionClient ("en" on /en pages). */
export default function SeoChannels({ locale = "fr" }) {
  const t = pick(COPY, locale);
  return (
    <section id="canaux" className="scroll-mt-24 bg-[#F6F7F4] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead
          size="md"
          className="max-w-4xl"
          title={t.title}
          intro={t.intro}
        />

        <LedgerList items={t.channels} className="mt-16 md:mt-20" />
      </div>
    </section>
  );
}
