import CarriersClient from "@/app/(fr)/carrieres/CarriersClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Sales and digital careers | Suzali Conseil",
  description:
    "Join Suzali Conseil and contribute to B2B prospecting, sales strategy and digital transformation engagements carried out for our clients.",
  path: "/en/careers",
  locale: "en",
});

export default function CareersPage() {
  return <CarriersClient />;
}
