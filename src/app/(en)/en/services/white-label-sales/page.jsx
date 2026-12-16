import MarqueBlancheClient from "@/components/services/marque-blanche/MarqueBlancheClient";
import ServiceLongForm from "@/components/services/ServiceLongForm";
import { MARQUE_BLANCHE_CONTENT } from "@/content/services/marque-blanche.en";
import JsonLd from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";

// English pair of /services/vente-marque-blanche.
const PAGE = {
  title: "Outsourced B2B sales force in France | Suzali Conseil",
  description:
    "Outsourced white-label sales force: a dedicated team sells under your name, follows up on your opportunities and closes your B2B sales. Let’s talk.",
  path: "/en/services/white-label-sales",
  locale: "en",
};

export const metadata = createPageMetadata(PAGE);

export default function WhiteLabelSalesPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Outsourced sales force under your own brand",
          serviceType: "Outsourced B2B sales force",
          description: PAGE.description,
          path: PAGE.path,
        })}
      />
      <MarqueBlancheClient>
        <ServiceLongForm content={MARQUE_BLANCHE_CONTENT} locale="en" />
      </MarqueBlancheClient>
    </>
  );
}
