import OutboundClient from "@/components/services/outbound/OutboundClient";
import { OUTBOUND_FAQ } from "@/components/services/outbound/outbound-faq.en";
import JsonLd from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { faqSchema, serviceSchema } from "@/lib/structured-data";

// English pair of /services/outbound-marketing-b2b. Main intent: "B2B outbound agency".
const PAGE = {
  title: "B2B outbound agency: qualified meetings | Suzali Conseil",
  description:
    "B2B outbound agency: cold email, LinkedIn and ABM run for you, from targeting decision-makers to qualified meetings. Campaigns live within 7 days.",
  path: "/en/services/b2b-outbound-marketing",
  locale: "en",
};

export const metadata = createPageMetadata(PAGE);

export default function B2BOutboundMarketingPage() {
  return (
    <>
      {/* FAQPage emitted server-side from the same array as the visible FAQ
          (OutboundClient picks outbound-faq.en.js on English pages). */}
      <JsonLd
        data={[
          serviceSchema({
            name: "B2B outbound agency",
            serviceType: "B2B outbound marketing",
            description: PAGE.description,
            path: PAGE.path,
          }),
          faqSchema(OUTBOUND_FAQ, PAGE.path),
        ]}
      />
      <OutboundClient />
    </>
  );
}
