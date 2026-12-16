import SuzaLinkPageClient from "@/components/suzalink/SuzaLinkPageClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "SuzaLink prospecting CRM | Suzali Conseil",
  description:
    "SuzaLink, the Suzali Conseil CRM: track your outsourced prospecting in your client portal, with the contacts called, their status and your meetings.",
  path: "/en/suzalink-crm",
  locale: "en",
  keywords: [
    "prospecting CRM",
    "outsourced prospecting tracking",
    "prospecting client portal",
    "telemarketing reporting",
    "SuzaLink",
  ],
});

export default function SuzaLinkPage() {
  return <SuzaLinkPageClient />;
}
