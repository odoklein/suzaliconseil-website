import { LedgerList, SectionHead } from "../../../kit";
import { pick } from "@/lib/i18n/pick";

const COPY = {
  fr: {
    solutions: [
      {
        title: "Développement SaaS & Web Apps",
        description:
          "Création de plateformes robustes (CRM, ERP, Marketplace) parfaitement adaptées à vos règles métier. Pensées pour grandir avec vous.",
        meta: "React / Node.js",
      },
      {
        title: "Automatisation (RPA) & Workflows",
        description:
          "Connexion de vos outils (Salesforce, HubSpot, Stripe) pour automatiser la facturation, le reporting et l'onboarding client.",
        meta: "n8n / Make",
      },
      {
        title: "Intelligence Artificielle (GenAI)",
        description:
          "Intégration de modèles de langage pour analyser vos documents, générer du contenu ou assister votre support client.",
        meta: "IA générative",
      },
      {
        title: "APIs & Microservices",
        description:
          "Architecture moderne en microservices pour une agilité maximale. Développement d'API REST/GraphQL documentées.",
        meta: "Docker / K8s",
      },
      {
        title: "Scraping & Data Engineering",
        description:
          "Extraction de données massives du web pour enrichir votre CRM ou surveiller la concurrence.",
        meta: "Python / Selenium",
      },
      {
        title: "Audit Technique & Sécurité",
        description:
          "Analyse de code, tests de pénétration et mise en conformité RGPD de vos infrastructures.",
        meta: "Bonnes pratiques OWASP",
      },
    ],
    title: "Arrêtez de perdre du temps sur des tâches à faible valeur ajoutée",
    intro: (
      <>
        Vos équipes recopient des données d&apos;un outil à l&apos;autre ? Vos outils
        ne se parlent pas ?{" "}
        <strong className="font-semibold text-[#0D332B]">
          L&apos;automatisation et l&apos;IA sont vos leviers de rentabilité immédiate.
        </strong>
      </>
    ),
  },
  en: {
    solutions: [
      {
        title: "SaaS & Web App Development",
        description:
          "Building robust platforms (CRM, ERP, Marketplace) tailored to your business rules. Designed to grow with you.",
        meta: "React / Node.js",
      },
      {
        title: "Automation (RPA) & Workflows",
        description:
          "Connecting your tools (Salesforce, HubSpot, Stripe) to automate invoicing, reporting and customer onboarding.",
        meta: "n8n / Make",
      },
      {
        title: "Artificial Intelligence (GenAI)",
        description:
          "Integrating language models to analyze your documents, generate content or assist your customer support.",
        meta: "Generative AI",
      },
      {
        title: "APIs & Microservices",
        description:
          "Modern microservices architecture for maximum agility. Development of documented REST/GraphQL APIs.",
        meta: "Docker / K8s",
      },
      {
        title: "Scraping & Data Engineering",
        description:
          "Large-scale web data extraction to enrich your CRM or monitor the competition.",
        meta: "Python / Selenium",
      },
      {
        title: "Technical & Security Audit",
        description:
          "Code review, penetration testing and GDPR compliance for your infrastructure.",
        meta: "OWASP best practices",
      },
    ],
    title: "Stop wasting time on low-value tasks",
    intro: (
      <>
        Are your teams copying data from one tool to another? Do your tools
        not talk to each other?{" "}
        <strong className="font-semibold text-[#0D332B]">
          Automation and AI are your levers for immediate profitability.
        </strong>
      </>
    ),
  },
};

/* locale: passed by DeveloppementAutoClient ("en" on /en pages). */
export default function DevSolutions({ locale = "fr" }) {
  const t = pick(COPY, locale);
  return (
    <section id="solutions-tech" className="scroll-mt-24 bg-[#F6F7F4] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead
          size="md"
          className="max-w-4xl"
          title={t.title}
          intro={t.intro}
        />

        <LedgerList items={t.solutions} className="mt-16 md:mt-20" />
      </div>
    </section>
  );
}
