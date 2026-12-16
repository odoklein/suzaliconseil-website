import { DigitalClientPage } from "@/components/services/digital/DigitalClientPage";
import ServiceLongForm from "@/components/services/ServiceLongForm";
import { DIGITAL_CONTENT } from "@/content/services/digital-long-forms.en";
import JsonLd from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";

const PAGE = {
  title: "B2B digital agency: web, SEO and AI | Suzali Conseil",
  description:
    "B2B digital agency: strategy, websites, SEO, Google Ads and AI automation to attract qualified prospects and convert them. Book a call with our team.",
  path: "/en/services/digital",
  locale: "en",
};

export const metadata = createPageMetadata({ ...PAGE, theme: "digital" });

export default function DigitalPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "B2B digital agency",
          serviceType: "B2B digital marketing",
          description: PAGE.description,
          path: PAGE.path,
        })}
      />
      <DigitalClientPage>
        <ServiceLongForm content={DIGITAL_CONTENT} locale="en" />
      </DigitalClientPage>
    </>
  );
}
