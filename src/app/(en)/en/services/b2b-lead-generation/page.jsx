import LeadGenClient from "@/components/services/lead-gen/LeadGenClient";
import ServiceLongForm from "@/components/services/ServiceLongForm";
import { GENERATION_LEADS_CONTENT } from "@/content/services/generation-leads-b2b.en";
import JsonLd from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";

// English pair of /services/generation-leads-b2b.
const PAGE = {
  title: "B2B lead generation agency | Suzali Conseil",
  description:
    "B2B lead generation agency: ICP targeting, multichannel prospecting and BANT qualification to feed your sales reps with leads. Request a free audit.",
  path: "/en/services/b2b-lead-generation",
  locale: "en",
};

export const metadata = createPageMetadata(PAGE);

export default function B2BLeadGenerationPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "B2B lead generation agency for qualified leads",
          serviceType: "B2B lead generation",
          description: PAGE.description,
          path: PAGE.path,
        })}
      />
      <LeadGenClient>
        <ServiceLongForm content={GENERATION_LEADS_CONTENT} locale="en" />
      </LeadGenClient>
    </>
  );
}
