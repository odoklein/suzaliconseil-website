import TeleprospectionClient from "@/components/services/teleprospection/TeleprospectionClient";
import ServiceLongForm from "@/components/services/ServiceLongForm";
import { TELEPROSPECTION_CONTENT } from "@/content/services/teleprospection.en";
import JsonLd from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";

// English pair of /services/teleprospection-b2b.
const PAGE = {
  title: "B2B telemarketing agency in France | Suzali Conseil",
  description:
    "B2B telemarketing agency: callers trained on your offer phone your targets and book qualified meetings with decision-makers. Launch within 7 days.",
  path: "/en/services/b2b-telemarketing",
  locale: "en",
};

export const metadata = createPageMetadata(PAGE);

export default function B2BTelemarketingPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "B2B telemarketing agency",
          serviceType: "B2B telemarketing",
          description: PAGE.description,
          path: PAGE.path,
        })}
      />
      <TeleprospectionClient>
        <ServiceLongForm content={TELEPROSPECTION_CONTENT} locale="en" />
      </TeleprospectionClient>
    </>
  );
}
