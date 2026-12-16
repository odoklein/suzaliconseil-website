import PriseRdvClient from "@/components/services/prise-rdv/PriseRdvClient";
import ServiceLongForm from "@/components/services/ServiceLongForm";
import { PRISE_RDV_CONTENT } from "@/content/services/prise-rendez-vous.en";
import JsonLd from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/seo";
import { serviceSchema } from "@/lib/structured-data";

// English pair of /services/prise-rendez-vous-b2b.
const PAGE = {
  title: "B2B appointment setting: qualified meetings | Suzali Conseil",
  description:
    "B2B appointment setting: we reach your decision-makers, qualify their need and book the meeting in your calendar with a briefing. Let’s talk.",
  path: "/en/services/b2b-appointment-setting",
  locale: "en",
};

export const metadata = createPageMetadata(PAGE);

export default function B2BAppointmentSettingPage() {
  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: "B2B appointment setting with qualified meetings",
          serviceType: "B2B appointment setting",
          description: PAGE.description,
          path: PAGE.path,
        })}
      />
      <PriseRdvClient>
        <ServiceLongForm content={PRISE_RDV_CONTENT} locale="en" />
      </PriseRdvClient>
    </>
  );
}
