import ProspectionExternaliseePage from "@/components/services/externalisee/ProspectionExternaliseePage";
import { createPageMetadata } from "@/lib/seo";
import { TRANSACTIONAL_SERVICES_EN } from "@/lib/i18n/transactional-services-en";

const service = TRANSACTIONAL_SERVICES_EN.externalisee;
export const metadata = createPageMetadata({ ...service, locale: "en" });

export default function OutsourcedSalesProspectingPage() {
  return <ProspectionExternaliseePage service={service} locale="en" />;
}
