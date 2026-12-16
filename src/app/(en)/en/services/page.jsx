import { ServicesHub } from "@/components/services/ServicesHub";
import JsonLd from "@/components/seo/JsonLd";
import { createPageMetadata, SITE_URL } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";

const PAGE = {
  title: "B2B services: sales prospecting and digital | Suzali Conseil",
  description:
    "B2B prospecting, appointment setting, lead generation, websites, SEO and automation, managed by a single team. Book a scoping call.",
  path: "/en/services",
  locale: "en",
};

export const metadata = createPageMetadata({
  ...PAGE,
  keywords: [
    "B2B growth services",
    "outsourced sales prospecting",
    "B2B lead generation",
    "B2B appointment setting",
    "B2B digital strategy",
    "B2B digital agency",
    "CRM automation",
  ],
});

// The FAQPage is emitted by the visible FAQ (ServicesHub > FaqList).
const servicesSchema = {
  ...serviceSchema({
    name: "B2B sales prospecting and digital services",
    serviceType: "B2B sales prospecting and digital marketing",
    description: PAGE.description,
    path: PAGE.path,
  }),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Sales and digital expertise",
    itemListElement: [
      {
        "@type": "OfferCatalog",
        name: "B2B sales prospecting",
        url: `${SITE_URL}/en/services/sales`,
      },
      {
        "@type": "OfferCatalog",
        name: "B2B digital agency",
        url: `${SITE_URL}/en/services/digital`,
      },
    ],
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesSchema} />
      <ServicesHub />
    </>
  );
}
