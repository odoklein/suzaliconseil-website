import ContactClient from "@/app/(fr)/contact/ContactClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact our B2B prospecting agency | Suzali Conseil",
  description:
    "Get in touch with Suzali Conseil to discuss your objectives in B2B prospecting, lead generation, sales performance or digital strategy.",
  path: "/en/contact",
  locale: "en",
});

export default function ContactPage() {
  return <ContactClient />;
}
