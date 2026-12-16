/** Textes d'un composant écrits { fr: {...}, en: {...} } → ceux de la langue demandée (français par défaut). */
export function pick(copy, locale) {
  return copy[locale] ?? copy.fr;
}
