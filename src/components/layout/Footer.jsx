"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Linkedin,
  MapPin,
  Mail,
  MessageCircle,
} from "lucide-react";

import { usePathname } from "next/navigation";
import ClosingCta from "../kit/ClosingCta";
import LanguageSwitch from "./LanguageSwitch";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { alternatesFor, localizedPath } from "@/lib/i18n/routes";
import { pick } from "@/lib/i18n/pick";
import useCurrentYear from "@/lib/useCurrentYear";

const LINK_CLASS =
  "hover:text-white hover:translate-x-1 transform inline-block transition-all duration-200";

/* Hrefs are French paths; localizedPath() gives the English ones.
   keepFrench: the page exists in French only and the label says so. */
const COPY = {
  fr: {
    tagline: (
      <>
        Votre partenaire de croissance, alliant expertise commerciale et
        stratégie digitale pour des résultats concrets.
      </>
    ),
    expertiseTitle: "Expertises",
    expertise: [
      { href: "/services/commercial", label: "Pôle Performance Commerciale" },
      { href: "/services/digital", label: "Pôle Stratégie Digitale" },
      { href: "/services/generation-leads-b2b", label: "Génération de leads" },
      { href: "/services/digital/seo-acquisition", label: "Référencement SEO" },
      { href: "/services/digital/seo-acquisition", label: "Publicité en ligne (Ads)" },
    ],
    agencyTitle: "Agence",
    agency: [
      { href: "/etudes-de-cas", label: "Études de cas" },
      { href: "/suzalink-crm", label: "SuzaLink CRM" },
      { href: "/equipe", label: "Notre Équipe" },
      { href: "/carrieres", label: "Carrières" },
      { href: "/actualites", label: "Actualités" },
      { href: "/contact", label: "Contact" },
      { href: "/services", label: "Services" },
      { href: "/portal/login", label: "Espace client", rel: "nofollow", keepFrench: true },
    ],
    contactTitle: "Nous contacter",
    rights: "Tous droits réservés.",
    legal: "Mentions légales",
  },
  en: {
    tagline: (
      <>
        Your growth partner, combining sales expertise and digital strategy
        for concrete results.
      </>
    ),
    expertiseTitle: "Expertise",
    expertise: [
      { href: "/services/commercial", label: "Sales Performance" },
      { href: "/services/digital", label: "Digital Strategy" },
      { href: "/services/generation-leads-b2b", label: "Lead generation" },
      { href: "/services/digital/seo-acquisition", label: "SEO" },
      { href: "/services/digital/seo-acquisition", label: "Online advertising (Ads)" },
    ],
    agencyTitle: "Agency",
    agency: [
      { href: "/etudes-de-cas", label: "Case studies" },
      { href: "/suzalink-crm", label: "SuzaLink CRM" },
      { href: "/equipe", label: "Our Team" },
      { href: "/carrieres", label: "Careers" },
      { href: "/actualites", label: "Insights (in French)", keepFrench: true },
      { href: "/contact", label: "Contact" },
      { href: "/services", label: "Services" },
      { href: "/portal/login", label: "Client area", rel: "nofollow", keepFrench: true },
    ],
    contactTitle: "Contact us",
    rights: "All rights reserved.",
    legal: "Legal notice (in French)",
  },
};

const Footer = ({ year: serverYear }) => {
  const year = useCurrentYear(serverYear);
  const pathname = usePathname();
  const locale = useLocale();
  const t = pick(COPY, locale);
  const href = (link) => (link.keepFrench ? link.href : localizedPath(link.href, locale));
  // English pages are matched through their French pair.
  const frPath = alternatesFor(pathname)?.fr ?? pathname;

  /* Pages that end on their own ClosingCta (tailored copy) skip the default one. */
  const hideGlobalCTA =
    frPath?.startsWith("/services") ||
    frPath === "/contact" ||
    frPath === "/equipe" ||
    frPath === "/offres" ||
    frPath === "/etudes-de-cas" ||
    frPath === "/suzalink-crm" ||
    frPath === "/carrieres" ||
    pathname?.startsWith("/portal");

  return (
    <>
    {!hideGlobalCTA && <ClosingCta />}
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0D332B] pb-10 pt-20 text-[#F7FAF8]">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Column 1: Brand */}
          <div className="space-y-6">
            <Link href={localizedPath("/", locale)} className="inline-block relative h-10 w-40 group">
              <Image
                src="/assets/whitelogo.svg"
                alt="Suzali Conseil"
                width={180}
                height={50}
                className="h-12 w-auto transition-transform duration-300 group-hover:scale-105"
              />
            </Link>
            <p className="text-[#B9CBC4] text-sm leading-relaxed max-w-xs">
              {t.tagline}
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/company/suzali-conseil"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn – Suzali Conseil"
                className="p-2.5 bg-white/5 rounded-xl border border-white/10 hover:bg-[#B0FF5B] hover:text-[#0D332B] hover:border-[#B0FF5B] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <p className="mb-6 font-heading text-base font-semibold tracking-[-0.02em] text-[#F7FAF8]">
              {t.expertiseTitle}
            </p>
            <ul className="space-y-4 text-[#B9CBC4] text-sm">
              {t.expertise.map((link) => (
                <li key={link.label}>
                  <Link href={href(link)} className={LINK_CLASS}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Entreprise */}
          <div>
            <p className="mb-6 font-heading text-base font-semibold tracking-[-0.02em] text-[#F7FAF8]">
              {t.agencyTitle}
            </p>
            <ul className="space-y-4 text-[#B9CBC4] text-sm">
              {t.agency.map((link) => (
                <li key={link.label}>
                  <Link href={href(link)} rel={link.rel} className={LINK_CLASS}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <p className="mb-6 font-heading text-base font-semibold tracking-[-0.02em] text-[#F7FAF8]">
              {t.contactTitle}
            </p>
            <ul className="space-y-4 text-[#B9CBC4] text-sm">
              <li className="flex items-start gap-3 group">
                <MapPin
                  size={18}
                  className="text-[#B0FF5B]/50 mt-0.5 group-hover:text-[#B0FF5B] transition-colors"
                />
                <span className="group-hover:text-white transition-colors">
                  10 RUE DE LA PAIX
                  <br />
                  75002 PARIS, France
                </span>
              </li>
              <li className="flex items-center gap-3 group">
                <Mail
                  size={18}
                  className="text-[#B0FF5B]/50 group-hover:text-[#B0FF5B] transition-colors"
                />
                <a
                  href="mailto:contact@suzaliconseil.com"
                  className="hover:text-white transition-colors"
                >
                  contact@suzaliconseil.com
                </a>
              </li>
              <li className="flex items-center gap-3 group">
                <MessageCircle
                  size={18}
                  className="text-[#B0FF5B]/50 group-hover:text-[#B0FF5B] transition-colors"
                />
                <a
                  href="https://wa.me/33643638110"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp : +33 6 43 63 81 10
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Separator */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#B9CBC4]/80">
          <p>
            © {year} Suzali Conseil. {t.rights}
          </p>
          <div className="flex items-center gap-6">
            <LanguageSwitch className="text-xs" />
            <Link
              href="/mentions-legales"
              className="hover:text-white transition-colors"
            >
              {t.legal}
            </Link>
          </div>
        </div>
      </div>
    </footer>
    </>
  );
};

export default Footer;
