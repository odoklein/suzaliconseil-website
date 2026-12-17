"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import LeadModal from "./LeadModal";
import { Marker, Reveal, SectionHead } from "../kit";
import { getPricing } from "../../lib/offers-pricing-meta";
import { CADENCE_LABEL_BY_LOCALE, getStarterOffer } from "@/lib/i18n/offers-en";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pick } from "@/lib/i18n/pick";
import { offerServiceLabel } from "./service-labels";

const COPY = {
  fr: {
    title: (
      <>
        Pour démarrer, une seule offre : <Marker>le Pack Lancement</Marker>.
      </>
    ),
    start: "Démarrer avec le ",
    included: "Ce qui est inclus",
    forWho: (months) => (
      <>
        Pour les startups et les petites PME qui veulent tester la prospection externalisée
        avant d&apos;aller plus loin. Durée de {months} mois maximum.
      </>
    ),
    recap: "Vous recevez par email le récapitulatif de l'offre dès l'envoi de votre demande.",
  },
  en: {
    title: (
      <>
        To get started, a single offer: <Marker>the Pack Lancement</Marker>.
      </>
    ),
    start: "Start with the ",
    included: "What is included",
    forWho: (months) => (
      <>
        For startups and small businesses that want to test outsourced prospecting
        before going further. {months} months maximum.
      </>
    ),
    recap: "You receive a summary of the offer by email (in French) as soon as you send your request.",
  },
};

/*
 * L'offre de démarrage, seule sur son chapitre, juste sous le hero de /offres :
 * c'est la première décision proposée au visiteur, avant le catalogue.
 * Toutes les données viennent du catalogue (STARTER_OFFER).
 */
export default function StarterOffer() {
  const [isOpen, setIsOpen] = useState(false);
  const close = useCallback(() => setIsOpen(false), []);
  const locale = useLocale();
  const t = pick(COPY, locale);
  const offer = getStarterOffer(locale);
  const pricing = getPricing(offer.id);

  return (
    <section id="pack-lancement" className="scroll-mt-24 bg-[#F6F7F4] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHead
            className="lg:col-span-7"
            title={t.title}
          />
          <Reveal
            as="p"
            delay={160}
            className="max-w-[44ch] text-lg leading-relaxed text-[#4E605B] lg:col-span-5 lg:pb-2"
          >
            {offer.description}
          </Reveal>
        </div>

        <Reveal
          variant="focus"
          className="mt-14 grid overflow-hidden rounded-[22px] bg-[#0D332B] text-[#F7FAF8] shadow-[0_60px_110px_-60px_rgba(13,51,43,0.7)] md:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
        >
          {/* Prix et action */}
          <div className="flex flex-col p-8 sm:p-10 lg:p-14">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-heading text-[clamp(1.8rem,3vw,2.4rem)] font-semibold leading-tight tracking-[-0.04em]">
                {offer.name}
              </h3>
              {offer.tag && (
                <span className="chip-status" data-step="2">
                  {offer.tag}
                </span>
              )}
            </div>
            <p className="mt-2 font-mono text-[12px] text-[#B9CBC4]">{CADENCE_LABEL_BY_LOCALE[locale][pricing.cadence]}</p>

            <p className="mt-10 font-heading text-[clamp(4rem,9vw,7rem)] font-semibold leading-none tracking-[-0.055em] tabular-nums">
              {offer.price}
            </p>
            <p className="mt-4 font-mono text-[14px] text-[#B9CBC4]">{offer.billing}</p>

            <div className="mt-10 flex flex-col items-stretch gap-3 sm:items-start lg:mt-auto lg:pt-12">
              <button
                type="button"
                onClick={() => setIsOpen(true)}
                className="group/btn inline-flex min-h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#B0FF5B] px-8 py-3 text-base font-semibold tracking-[-0.01em] text-[#0D332B] transition-colors duration-300 hover:bg-[#C8FF8D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0FF5B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D332B]"
              >
                {t.start}{offer.name}
                <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover/btn:translate-x-1" />
              </button>
              {offer.serviceHref && (
                <Link
                  href={offer.serviceHref}
                  className="group/link inline-flex min-h-12 items-center justify-center gap-1.5 whitespace-nowrap px-2 sm:justify-start text-sm font-semibold text-[#F7FAF8] underline decoration-[#B0FF5B]/60 decoration-[2px] underline-offset-[6px] hover:decoration-[#B0FF5B]"
                >
                  {offerServiceLabel(offer.serviceHref, locale)}
                  <ArrowUpRight size={15} aria-hidden="true" className="text-[#B0FF5B]" />
                </Link>
              )}
            </div>
          </div>

          {/* Contenu */}
          <div className="border-t border-white/12 p-8 sm:p-10 lg:border-l lg:border-t-0 lg:p-14">
            <p className="text-sm font-semibold">{t.included}</p>
            <ul className="mt-3 border-t border-white/12">
              {offer.features.map((feature) => (
                <li key={feature} className="flex items-start gap-4 border-b border-white/12 py-5">
                  <Check size={20} strokeWidth={2.75} aria-hidden="true" className="mt-0.5 shrink-0 text-[#B0FF5B]" />
                  <span className="text-lg leading-snug text-[#E4ECE8]">{feature}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[15px] leading-relaxed text-[#CFDDD7]">
              {t.forWho(pricing.maxMonths)}
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-[#CFDDD7]">
              {t.recap}
            </p>
          </div>
        </Reveal>
      </div>

      <LeadModal isOpen={isOpen} onClose={close} offer={offer} />
    </section>
  );
}
