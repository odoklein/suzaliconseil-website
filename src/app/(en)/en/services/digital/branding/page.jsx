import BrandingClient from "@/components/services/digital/branding/BrandingClient";
import ServiceLongForm from "@/components/services/ServiceLongForm";
import { BRANDING_CONTENT } from "@/content/services/digital-long-forms.en";
import JsonLd from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";

const PAGE = {
  title: "B2B branding and visual identity | Suzali Conseil",
  description:
    "B2B branding: logo, brand style guide and brand platform kept consistent across all your sales materials. Give your brand the image it deserves.",
  path: "/en/services/digital/branding",
  locale: "en",
};

export const metadata = createPageMetadata({ ...PAGE, theme: "digital" });

export default function BrandingPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "B2B branding and visual identity",
          serviceType: "Visual identity",
          description: PAGE.description,
          path: PAGE.path,
        })}
      />
      <BrandingClient>
        <ServiceLongForm content={BRANDING_CONTENT} locale="en" />
      </BrandingClient>
    </>
  );
}
