import StrategieDigitaleClient from "@/components/services/digital/strategie/StrategieDigitaleClient";
import ServiceLongForm from "@/components/services/ServiceLongForm";
import { STRATEGIE_DIGITALE_CONTENT } from "@/content/services/digital-long-forms.en";
import JsonLd from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";

const PAGE = {
  title: "B2B digital marketing strategy consulting | Suzali Conseil",
  description:
    "B2B digital strategy consulting: an audit, a prioritized roadmap and clear KPIs to steer your acquisition. Ask for a free diagnostic of your situation.",
  path: "/en/services/digital/digital-strategy",
  locale: "en",
};

export const metadata = createPageMetadata({ ...PAGE, theme: "digital" });

export default function DigitalStrategyPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "B2B digital marketing strategy consulting",
          serviceType: "Digital strategy consulting",
          description: PAGE.description,
          path: PAGE.path,
        })}
      />
      <StrategieDigitaleClient>
        <ServiceLongForm content={STRATEGIE_DIGITALE_CONTENT} locale="en" />
      </StrategieDigitaleClient>
    </>
  );
}
