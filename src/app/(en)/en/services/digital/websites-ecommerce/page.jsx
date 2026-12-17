import SitesWebClient from "@/components/services/digital/sites-web/SitesWebClient";
import ServiceLongForm from "@/components/services/ServiceLongForm";
import { SITES_WEB_CONTENT } from "@/content/services/digital-long-forms.en";
import JsonLd from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";

const PAGE = {
  title: "B2B website and e-commerce development | Suzali Conseil",
  description:
    "B2B websites and e-commerce that are fast, accessible and built to convert, with SEO built in from the first mockup. Estimate the cost of your website.",
  path: "/en/services/digital/websites-ecommerce",
  locale: "en",
};

export const metadata = createPageMetadata({ ...PAGE, theme: "digital" });

export default function WebsitesEcommercePage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "B2B website and e-commerce development",
          serviceType: "Website development",
          description: PAGE.description,
          path: PAGE.path,
        })}
      />
      <SitesWebClient>
        <ServiceLongForm content={SITES_WEB_CONTENT} locale="en" />
      </SitesWebClient>
    </>
  );
}
