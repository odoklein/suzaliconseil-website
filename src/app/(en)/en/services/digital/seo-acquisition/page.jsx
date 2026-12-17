import SeoAcquisitionClient from "@/components/services/digital/seo-acquisition/SeoAcquisitionClient";
import ServiceLongForm from "@/components/services/ServiceLongForm";
import { SEO_ACQUISITION_CONTENT } from "@/content/services/seo-acquisition.en";
import JsonLd from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";

const PAGE = {
  title: "B2B digital acquisition and SEO agency | Suzali Conseil",
  description:
    "B2B digital acquisition agency: SEO, Google Ads and Social Ads managed on your conversions, not on traffic. Request an audit of your acquisition.",
  path: "/en/services/digital/seo-acquisition",
  locale: "en",
};

export const metadata = createPageMetadata({ ...PAGE, theme: "digital" });

export default function SeoAcquisitionPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "B2B digital acquisition agency",
          serviceType: "Digital acquisition and SEO",
          description: PAGE.description,
          path: PAGE.path,
        })}
      />
      <SeoAcquisitionClient>
        <ServiceLongForm content={SEO_ACQUISITION_CONTENT} locale="en" />
      </SeoAcquisitionClient>
    </>
  );
}
