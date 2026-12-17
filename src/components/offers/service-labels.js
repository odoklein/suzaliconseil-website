import { serviceLabel } from "../../lib/article-services";

/*
 * Ancre du lien « page service » d'une offre. En anglais, l'offre localisée
 * porte déjà le chemin anglais (localizeOffer) : le libellé est cherché ici.
 */
const SERVICE_LABEL_EN = {
  "/en/services/outsourced-b2b-marketing": "Outsourced B2B marketing",
  "/en/services/outsourced-sales-prospecting": "Outsourced sales prospecting",
  "/en/services/b2b-appointment-setting": "Qualified B2B appointment setting",
  "/en/services/b2b-lead-qualification": "B2B lead qualification",
  "/en/services/b2b-prospect-database": "Qualified B2B prospect database",
  "/en/services/b2b-email-sms-campaigns": "B2B email and SMS campaigns",
};

export function offerServiceLabel(href, locale) {
  if (locale !== "en") return serviceLabel(href);
  return SERVICE_LABEL_EN[href] ?? "See the service";
}
