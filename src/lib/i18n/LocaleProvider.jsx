"use client";

import { createContext, useContext } from "react";

const LocaleContext = createContext("fr");

/** Posé par chaque layout racine : "fr" dans src/app/(fr), "en" dans src/app/(en). */
export function LocaleProvider({ locale, children }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

/** Langue de la page courante ; "fr" hors fournisseur. */
export function useLocale() {
  return useContext(LocaleContext);
}
