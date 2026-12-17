"use client";

import React, { useState, useCallback } from "react";
import { CheckCircle, AlertCircle, ArrowRight, ArrowUpRight } from "lucide-react";
import { submitContact } from "./actions";
import { PageHero, ClosingCta } from "@/components/kit";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { localizedPath } from "@/lib/i18n/routes";
import { pick } from "@/lib/i18n/pick";

// The email to the team stays in French (the action adds a line for English visitors).
const COPY = {
  fr: {
    channels: [
      {
        label: "Email",
        note: "Notre canal privilégié",
        value: "contact@suzaliconseil.com",
        href: "mailto:contact@suzaliconseil.com",
      },
      {
        label: "WhatsApp",
        note: "Écrivez-nous, du lundi au vendredi",
        value: "+33 6 43 63 81 10",
        actions: [
          { label: "Écrire sur WhatsApp", href: "https://wa.me/33643638110", external: true },
        ],
      },
      {
        label: "Adresse",
        note: "Siège social",
        value: "10 Rue de la Paix, 75002 Paris",
      },
    ],
    actionLabel: (label, value) => `${label} au ${value}`,
    formTitle: "Envoyez-nous un message",
    formIntro: "Remplissez les détails ci-dessous et nous prendrons contact avec vous rapidement.",
    fullName: "Nom complet",
    fullNamePlaceholder: "Votre nom",
    email: "Email professionnel",
    emailPlaceholder: "exemple@entreprise.com",
    phone: "Téléphone",
    phonePlaceholder: "06 12 34 56 78",
    subject: "Sujet",
    subjectPlaceholder: "Comment pouvons-nous vous aider ?",
    message: "Votre message",
    messagePlaceholder: "Détaillez votre demande…",
    sending: "Envoi…",
    submit: "Envoyer le message",
    heroTitle: "Contactez notre agence de prospection B2B",
    crumb: "Contact",
    heroIntro:
      "Une question stratégique, un besoin d'accompagnement ou une opportunité commerciale ? Notre équipe vous répond rapidement.",
    ctaTitle: "Vous préférez en parler de vive voix ?",
    ctaIntro:
      "Réservez un appel stratégique gratuit. En 30 minutes, nous regardons votre situation et vous disons par où commencer.",
    ctaSecondary: "Voir nos offres",
  },
  en: {
    channels: [
      {
        label: "Email",
        note: "Our preferred channel",
        value: "contact@suzaliconseil.com",
        href: "mailto:contact@suzaliconseil.com",
      },
      {
        label: "WhatsApp",
        note: "Write to us, Monday to Friday",
        value: "+33 6 43 63 81 10",
        actions: [
          { label: "Message us on WhatsApp", href: "https://wa.me/33643638110", external: true },
        ],
      },
      {
        label: "Address",
        note: "Head office",
        value: "10 Rue de la Paix, 75002 Paris",
      },
    ],
    actionLabel: (label, value) => `${label} at ${value}`,
    formTitle: "Send us a message",
    formIntro: "Fill in the details below and we will get back to you shortly.",
    fullName: "Full name",
    fullNamePlaceholder: "Your name",
    email: "Business email",
    emailPlaceholder: "example@company.com",
    phone: "Phone",
    phonePlaceholder: "+33 6 12 34 56 78",
    subject: "Subject",
    subjectPlaceholder: "How can we help you?",
    message: "Your message",
    messagePlaceholder: "Describe your request…",
    sending: "Sending…",
    submit: "Send message",
    heroTitle: "Contact our B2B prospecting agency",
    crumb: "Contact",
    heroIntro:
      "A strategic question, a need for support or a business opportunity? Our team will get back to you quickly.",
    ctaTitle: "Would you rather talk it through?",
    ctaIntro:
      "Book a free strategy call. In 30 minutes, we look at your situation and tell you where to start.",
    ctaSecondary: "See our offers",
  },
};

const FIELD =
  "w-full rounded-[12px] border border-[#0D332B]/16 bg-[#F6F7F4] px-4 py-3.5 text-[15px] text-[#0D332B] outline-none transition-[border-color,background-color,box-shadow] duration-300 placeholder:text-[#4E605B]/80 hover:border-[#0D332B]/30 focus:border-[#0D332B] focus:bg-white focus:ring-4 focus:ring-[#B0FF5B]/40";
const LABEL = "mb-2 block text-sm font-semibold text-[#0D332B]";

export default function ContactClient() {
  const locale = useLocale();
  const t = pick(COPY, locale);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const handleSubmit = useCallback(async (event) => {
    event.preventDefault();
    setLoading(true);
    setFeedback(null);

    const formData = new FormData(event.target);
    formData.append("locale", locale);
    const result = await submitContact(formData);

    if (result.success) {
      setFeedback({ type: "success", message: result.message });
      event.target.reset();
    } else {
      setFeedback({ type: "error", message: result.error });
    }
    setLoading(false);
  }, [locale]);

  const form = (
    <div className="rounded-[22px] bg-[#FCFDFC] p-6 text-[#0D332B] shadow-[0_50px_90px_-40px_rgba(0,0,0,0.6)] sm:p-8 md:p-10">
      <h2 className="font-heading text-[1.7rem] font-semibold leading-tight tracking-[-0.035em] md:text-[2rem]">
        {t.formTitle}
      </h2>
      <p className="mt-2 text-[15px] leading-relaxed text-[#4E605B]">
        {t.formIntro}
      </p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        {feedback && (
          <div
            role={feedback.type === "error" ? "alert" : "status"}
            className={`flex items-start gap-3 rounded-[12px] p-4 text-sm font-medium ${
              feedback.type === "success"
                ? "bg-[#E3FFC4] text-[#0D332B]"
                : "bg-[#FDECEA] text-[#8A1C12]"
            }`}
          >
            {feedback.type === "success" ? (
              <CheckCircle size={18} className="mt-0.5 shrink-0" />
            ) : (
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
            )}
            <p>{feedback.message}</p>
          </div>
        )}

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="fullName" className={LABEL}>
              {t.fullName}
            </label>
            <input type="text" id="fullName" name="fullName" required placeholder={t.fullNamePlaceholder} autoComplete="name" className={FIELD} />
          </div>
          <div>
            <label htmlFor="email" className={LABEL}>
              {t.email}
            </label>
            <input type="email" id="email" name="email" required placeholder={t.emailPlaceholder} autoComplete="email" className={FIELD} />
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="phone" className={LABEL}>
              {t.phone}
            </label>
            <input type="tel" id="phone" name="phone" required placeholder={t.phonePlaceholder} autoComplete="tel" inputMode="tel" className={FIELD} />
          </div>
          <div>
            <label htmlFor="subject" className={LABEL}>
              {t.subject}
            </label>
            <input type="text" id="subject" name="subject" placeholder={t.subjectPlaceholder} className={FIELD} />
          </div>
        </div>

        <div>
          <label htmlFor="message" className={LABEL}>
            {t.message}
          </label>
          <textarea id="message" name="message" required placeholder={t.messagePlaceholder} rows={5} className={`${FIELD} resize-none`} />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#0D332B] px-7 py-3 text-sm font-semibold tracking-[-0.01em] text-[#F7FAF8] transition-colors duration-300 hover:bg-[#1A4D43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D332B] focus-visible:ring-offset-2 disabled:cursor-wait disabled:opacity-70 md:w-auto"
        >
          {loading ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" aria-hidden="true" />
              {t.sending}
            </>
          ) : (
            <>
              {t.submit}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </>
          )}
        </button>
      </form>
    </div>
  );

  return (
    <div className="w-full bg-[#F6F7F4]">
      <PageHero
        title={t.heroTitle}
        breadcrumbs={[{ label: t.crumb, href: localizedPath("/contact", locale) }]}
        intro={t.heroIntro}
        aside={form}
        align="start"
      >
        {/* The channels, as a ledger drawn on the ink. */}
        <ul className="hero-focus mt-12 max-w-[36rem] border-t border-white/12" style={{ "--rise-delay": "520ms" }}>
          {t.channels.map(({ label, note, value, href, external, actions }) => {
            const row = "flex flex-col items-start gap-1.5 border-b border-white/12 px-1 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6";
            // Un même numéro, deux usages : appel et WhatsApp.
            if (actions) {
              return (
                <li key={label}>
                  <div className={row}>
                    <span className="min-w-0">
                      <span className="block text-[15px] font-semibold text-[#F7FAF8]">{label}</span>
                      <span className="block text-sm text-[#B9CBC4]">{note}</span>
                    </span>
                    <span className="flex flex-wrap items-center gap-2 sm:justify-end">
                      <span className="mr-1 text-[15px] font-medium tabular-nums text-[#F7FAF8]">{value}</span>
                      {actions.map((action) => (
                        <a
                          key={action.label}
                          href={action.href}
                          {...(action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                          aria-label={t.actionLabel(action.label, value)}
                          className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/25 px-4 text-sm font-semibold text-[#F7FAF8] transition-colors hover:border-[#B0FF5B] hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0FF5B]"
                        >
                          {action.label}
                          <ArrowUpRight size={14} aria-hidden="true" className="text-[#B0FF5B]" />
                        </a>
                      ))}
                    </span>
                  </div>
                </li>
              );
            }
            const inner = (
              <>
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold text-[#F7FAF8]">{label}</span>
                  <span className="block text-sm text-[#B9CBC4]">{note}</span>
                </span>
                <span className="flex min-w-0 items-center gap-2 text-[15px] sm:text-right font-medium tabular-nums text-[#F7FAF8]">
                  <span>{value}</span>
                  {href && <ArrowUpRight size={15} aria-hidden="true" className="shrink-0 text-[#B0FF5B]" />}
                </span>
              </>
            );
            return (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`ledger-row on-ink ${row} outline-none focus-visible:ring-2 focus-visible:ring-[#B0FF5B]`}
                  >
                    {inner}
                  </a>
                ) : (
                  <div className={row}>{inner}</div>
                )}
              </li>
            );
          })}
        </ul>
      </PageHero>

      <ClosingCta
        title={t.ctaTitle}
        intro={t.ctaIntro}
        secondary={{ label: t.ctaSecondary, href: localizedPath("/offres", locale) }}
      />
    </div>
  );
}
