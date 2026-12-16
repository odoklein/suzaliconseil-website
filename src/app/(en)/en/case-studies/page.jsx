import EtudesDeCasClient from "@/components/etudes-de-cas/EtudesDeCasClient";
import { createPageMetadata } from "@/lib/seo";
import { CASE_STUDIES } from "@/lib/i18n/case-studies-en";

export const metadata = createPageMetadata({
  title: "Case studies: B2B & digital projects | Suzali Conseil",
  description:
    "Discover the context, approach and deliverables of prospecting, web development and automation engagements carried out by Suzali Conseil.",
  path: "/en/case-studies",
  locale: "en",
  keywords: [
    "B2B case studies",
    "outsourced sales prospecting",
    "web development project",
    "CRM automation",
    "B2B growth agency",
  ],
});

const caseStudiesSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Suzali Conseil case studies",
  itemListElement: CASE_STUDIES.map((study, index) => ({
    "@type": "ListItem",
    position: index + 1,
    url: `https://suzaliconseil.com/en/case-studies#${study.id}`,
    item: {
      "@type": "CreativeWork",
      name: study.clientLabel,
      description: study.summary,
      inLanguage: "en",
    },
  })),
};

export default function CaseStudiesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudiesSchema) }}
      />
      <EtudesDeCasClient />
    </>
  );
}
