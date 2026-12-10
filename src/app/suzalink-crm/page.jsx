import SuzaLinkPageClient from "../../components/suzalink/SuzaLinkPageClient";
import { createPageMetadata } from "../../lib/seo";

export const metadata = createPageMetadata({
  title: "CRM de prospection SuzaLink | Suzali Conseil",
  description:
    "SuzaLink, le CRM de Suzali Conseil : suivez votre prospection externalisée dans votre espace client, avec les contacts appelés, leur statut et vos rendez-vous.",
  path: "/suzalink-crm",
  keywords: [
    "crm prospection",
    "suivi prospection externalisée",
    "espace client prospection",
    "reporting téléprospection",
    "SuzaLink",
  ],
});

export default function SuzaLinkPage() {
  return <SuzaLinkPageClient />;
}
