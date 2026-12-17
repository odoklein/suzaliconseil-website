"use server";

import { headers } from "next/headers";
import { db } from "../lib/db";
import { leads } from "../db/schema";
import { sendMail } from "../lib/mail";
import { getOfferById } from "../lib/offers-catalog";
import { clientIp, rateLimit } from "../lib/rate-limit";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  emailLayout,
  escapeHtml,
  offerSummaryHtml,
  offerSummaryText,
} from "../lib/email-templates";
import { SITE_URL } from "../lib/seo";
import { isQuotable, quoteHtml, quoteText } from "../lib/quote-email";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Messages shown in the form. The emails (team alert, visitor summary) stay in French.
const ERRORS = {
  fr: {
    required: "Veuillez remplir tous les champs obligatoires.",
    email: "Adresse email invalide.",
    rateLimit: "Trop de demandes envoyées. Réessayez dans une heure ou écrivez-nous.",
    failed: "Une erreur est survenue lors de l'envoi.",
  },
  en: {
    required: "Please fill in all required fields.",
    email: "Invalid email address.",
    rateLimit: "Too many requests sent. Please try again in an hour or write to us.",
    failed: "An error occurred while sending your request.",
  },
};

const field = (formData, name, max) => (formData.get(name)?.toString() || "").trim().slice(0, max);

/**
 * Offres demandées, relues dans le catalogue à partir de leurs ids : le nom,
 * le prix et le contenu envoyés par email ne viennent jamais du navigateur.
 */
function requestedOffers(formData) {
  const ids = [
    ...field(formData, "offerIds", 500).split(","),
    field(formData, "offerId", 100),
  ]
    .map((id) => id.trim())
    .filter(Boolean);
  const unique = [...new Set(ids)];
  return unique.map(getOfferById).filter(Boolean).slice(0, 10);
}

export async function submitLead(formData) {
  // Champ piège invisible : rempli = robot. On répond « ok » sans rien faire.
  if (field(formData, "website", 200)) return { success: true, confirmationSent: false };

  const fromEnglishSite = field(formData, "locale", 5) === "en";
  const errors = fromEnglishSite ? ERRORS.en : ERRORS.fr;

  const fullName = field(formData, "fullName", 120);
  const email = field(formData, "email", 200).toLowerCase();
  const phone = field(formData, "phone", 40);
  const companyName = field(formData, "companyName", 160);
  const message = field(formData, "message", 3000);
  const offerId = field(formData, "offerId", 100);
  const offers = requestedOffers(formData);
  const offerName = offers.length
    ? offers.map((o) => o.name).join(" + ")
    : field(formData, "offerName", 160);

  if (!fullName || !email) {
    return { success: false, error: errors.required };
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { success: false, error: errors.email };
  }

  const ip = clientIp(await headers());
  if (!rateLimit(`lead:${ip}`, { limit: 5, windowMs: 3_600_000 })) {
    return { success: false, error: errors.rateLimit };
  }

  const storedMessage = offerName
    ? [`Offre demandée: ${offerName}`, message].filter(Boolean).join("\n\n")
    : message;

  try {
    await db.insert(leads).values({
      fullName,
      email,
      phone: phone || null,
      companyName: companyName || null,
      offerId: UUID_PATTERN.test(offerId) ? offerId : null,
      message: storedMessage,
    });
  } catch (error) {
    console.error("Failed to submit lead:", error);
    return { success: false, error: errors.failed };
  }

  // 1. Alerte de l'équipe (comme avant).
  const teamTo = process.env.LEADS_TO || process.env.CONTACT_TO || process.env.SMTP_USER;
  const teamTask = teamTo
    ? sendMail({
        to: teamTo,
        replyTo: email,
        subject: offerName ? `[Offre] ${offerName} — ${fullName}` : `[Offre] Nouvelle demande de ${fullName}`,
        text: [
          ...(fromEnglishSite ? ["Demande envoyée depuis la version anglaise du site", ""] : []),
          `Nom: ${fullName}`,
          `Email: ${email}`,
          `Téléphone: ${phone || "-"}`,
          `Société: ${companyName || "-"}`,
          "",
          storedMessage || "",
        ].join("\n"),
      })
    : Promise.resolve();

  // 2. Récapitulatif envoyé à la personne : ce qu'elle a demandé.
  //    Une adresse reçoit au plus 3 récapitulatifs par jour (anti-abus).
  const canConfirm = rateLimit(`lead-confirm:${email}`, { limit: 3, windowMs: 86_400_000 });
  const confirmTask = canConfirm
    ? sendMail({
        to: email,
        replyTo: process.env.LEADS_TO || process.env.CONTACT_TO || CONTACT_EMAIL,
        subject: isQuotable(offers)
          ? `Votre devis : ${offerName} — Suzali Conseil`
          : offerName
            ? `Votre demande : ${offerName} — Suzali Conseil`
            : "Votre demande à Suzali Conseil",
        // Offre à prix affiché : devis. Sinon (sur devis) : simple accusé de réception.
        text: isQuotable(offers)
          ? quoteText({ fullName, offers, phone, companyName })
          : confirmationText({ fullName, offers, offerName, phone, companyName }),
        html: isQuotable(offers)
          ? quoteHtml({ fullName, offers, phone, companyName })
          : confirmationHtml({ fullName, offers, offerName, phone, companyName }),
      }).then(() => Boolean(process.env.SMTP_USER && process.env.SMTP_PASS))
    : Promise.resolve(false);

  const [teamResult, confirmResult] = await Promise.allSettled([teamTask, confirmTask]);
  if (teamResult.status === "rejected") {
    console.error("Failed to send lead notification email:", teamResult.reason);
  }
  if (confirmResult.status === "rejected") {
    console.error("Failed to send lead confirmation email:", confirmResult.reason);
  }

  return {
    success: true,
    confirmationSent: confirmResult.status === "fulfilled" && confirmResult.value === true,
  };
}

/* ------------------------------------------------------------------ */

// Le message libre du visiteur n'est pas recopié : l'adresse saisie n'est pas vérifiée,
// le formulaire ne doit pas pouvoir servir à envoyer un texte arbitraire depuis notre domaine.
function confirmationHtml({ fullName, offers, offerName, phone, companyName }) {
  const recap = offers.length
    ? offers.map(offerSummaryHtml).join("")
    : offerName
      ? `<p style="margin:0 0 18px"><strong>Offre :</strong> ${escapeHtml(offerName)}</p>`
      : "";

  const yourDetails = [
    ["Nom", fullName],
    companyName ? ["Société", companyName] : null,
    phone ? ["Téléphone", phone] : null,
  ]
    .filter(Boolean)
    .map(([k, v]) => `<p style="margin:0 0 4px"><strong>${k} :</strong> ${escapeHtml(v)}</p>`)
    .join("");

  const body = `<p style="margin:0 0 14px">Bonjour ${escapeHtml(fullName)},</p>
<p style="margin:0 0 18px">Merci pour votre demande. Voici le récapitulatif de ce que vous avez demandé :</p>
${recap}
<p style="margin:0 0 6px;font-weight:600;color:#0d332b">Vos coordonnées</p>
${yourDetails}
<p style="margin:18px 0 0">Notre équipe vous recontacte très rapidement pour cadrer votre besoin. Une question d'ici là ? Répondez simplement à cet email ou écrivez-nous sur ${CONTACT_PHONE}.</p>
<p style="margin:14px 0 0;font-size:12px;color:#4e605b">Prix tels qu'affichés sur suzaliconseil.com le jour de votre demande.</p>`;

  return emailLayout({
    preheader: offerName ? `Récapitulatif de votre demande : ${offerName}` : "Récapitulatif de votre demande",
    title: "Nous avons bien reçu votre demande",
    body,
    cta: { label: "Revoir nos offres", href: `${SITE_URL}/offres` },
  });
}

function confirmationText({ fullName, offers, offerName, phone, companyName }) {
  return [
    `Bonjour ${fullName},`,
    "",
    "Merci pour votre demande. Voici le récapitulatif de ce que vous avez demandé :",
    "",
    offers.length ? offers.map(offerSummaryText).join("\n\n") : offerName ? `Offre : ${offerName}` : "",
    "",
    `Vos coordonnées : ${[fullName, companyName, phone].filter(Boolean).join(" · ")}`,
    "",
    `Notre équipe vous recontacte très rapidement. Une question d'ici là ? Répondez à cet email ou écrivez-nous sur ${CONTACT_PHONE}.`,
    "",
    "Suzali Conseil",
    `${CONTACT_EMAIL} · ${SITE_URL}`,
  ]
    .filter((line) => line !== null)
    .join("\n");
}
