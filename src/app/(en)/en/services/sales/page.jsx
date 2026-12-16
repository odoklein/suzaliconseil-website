import { CommercialClientPage } from "@/components/services/commercial/CommercialClientPage";
import ServiceLongForm from "@/components/services/ServiceLongForm";
import { COMMERCIAL_CONTENT } from "@/content/services/commercial.en";
import JsonLd from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";

const PAGE = {
  title: "B2B sales prospecting in France | Suzali Conseil",
  description:
    "Outsourced prospecting, telemarketing, outbound and appointment setting: a team that targets, contacts and qualifies your B2B prospects. Free audit.",
  path: "/en/services/sales",
  locale: "en",
};

export const metadata = createPageMetadata(PAGE);

export default function SalesPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "B2B sales prospecting solutions",
          serviceType: "B2B sales prospecting",
          description: PAGE.description,
          path: PAGE.path,
        })}
      />
      <CommercialClientPage>
        <ServiceLongForm content={COMMERCIAL_CONTENT} locale="en" />
      </CommercialClientPage>
    </>
  );
}
