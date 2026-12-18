"use client";

import { usePathname } from "next/navigation";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { switchPath } from "@/lib/i18n/routes";

const OPTIONS = [
  { locale: "fr", label: "FR", name: "Français" },
  { locale: "en", label: "EN", name: "English" },
];

/**
 * FR | EN : ouvre la même page dans l'autre langue (ou l'accueil si elle n'existe
 * pas). Simple <a> : les deux langues ont chacune leur layout racine, la page
 * se recharge entièrement.
 */
export default function LanguageSwitch({ className = "", onNavigate }) {
  const pathname = usePathname() || "/";
  const locale = useLocale();

  return (
    <div
      className={`flex items-center gap-1 text-[13px] font-semibold tracking-[-0.01em] ${className}`}
      data-language-switch=""
      role="group"
      aria-label={locale === "en" ? "Language" : "Langue"}
    >
      {OPTIONS.map((option, index) => {
        const isCurrent = option.locale === locale;
        return (
          <span key={option.locale} className="flex items-center gap-1">
            {index > 0 && (
              <span aria-hidden="true" className="text-current opacity-40">
                |
              </span>
            )}
            <a
              href={switchPath(pathname, option.locale)}
              hrefLang={option.locale}
              lang={option.locale}
              aria-current={isCurrent ? "true" : undefined}
              aria-label={`${option.label} – ${option.name}`}
              onClick={onNavigate}
              className="nav-focus inline-flex min-h-11 min-w-8 items-center justify-center rounded px-1 opacity-85transition-opacity hover:opacity-100 aria-[current=true]:opacity-100 aria-[current=true]:underline aria-[current=true]:decoration-[#85C947] aria-[current=true]:decoration-2 aria-[current=true]:underline-offset-4"
            >
              {option.label}
            </a>
          </span>
        );
      })}
    </div>
  );
}
