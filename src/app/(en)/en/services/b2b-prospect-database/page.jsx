import TransactionalServicePage from "@/components/services/TransactionalServicePage";
import { createPageMetadata } from "@/lib/seo";
import { TRANSACTIONAL_SERVICES_EN } from "@/lib/i18n/transactional-services-en";

const service = TRANSACTIONAL_SERVICES_EN.fichier;
export const metadata = createPageMetadata({ ...service, locale: "en" });

export default function B2BProspectDatabasePage() {
  return <TransactionalServicePage service={service} locale="en" />;
}
