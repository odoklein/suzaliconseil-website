import DeveloppementAutoClient from "@/components/services/digital/developpement-auto/DeveloppementAutoClient";
import ServiceLongForm from "@/components/services/ServiceLongForm";
import { AUTOMATISATION_CONTENT } from "@/content/services/digital-long-forms.en";
import JsonLd from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";

const PAGE = {
  title: "Custom development and AI automation | Suzali Conseil",
  description:
    "Custom web development and AI automation: business tools, CRM integrations and workflows that make your processes more reliable. Let us discuss your project.",
  path: "/en/services/digital/development-automation",
  locale: "en",
};

export const metadata = createPageMetadata({ ...PAGE, theme: "digital" });

export default function DevelopmentAutomationPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "Custom web development and AI automation",
          serviceType: "Development and automation",
          description: PAGE.description,
          path: PAGE.path,
        })}
      />
      <DeveloppementAutoClient>
        <ServiceLongForm content={AUTOMATISATION_CONTENT} locale="en" />
      </DeveloppementAutoClient>
    </>
  );
}
