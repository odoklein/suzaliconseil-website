import EquipeClient from "@/components/equipe/EquipeClient";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Our sales and digital team | Suzali Conseil",
  description:
    "Discover the Suzali Conseil team: management, prospecting, digital and technology brought together to support your B2B growth. Come and meet us.",
  path: "/en/team",
  locale: "en",
});

export default function TeamPage() {
  return <EquipeClient />;
}
