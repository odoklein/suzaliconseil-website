import { SITE_URL } from "./seo.js";

/*
 * Gabarits des emails envoyés par le site. Tout texte venant d'un visiteur
 * passe par escapeHtml. Couleurs de la marque (PRODUCT.md).
 */

export function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Texte brut → paragraphes HTML (échappés). */
export function textToHtml(text) {
  return escapeHtml(text)
    .split(/\n{2,}/)
    .map((p) => `<p style="margin:0 0 14px">${p.replace(/\n/g, "<br>")}</p>`)
    .join("");
}

export const CONTACT_EMAIL = "contact@suzaliconseil.com";
export const CONTACT_PHONE = "06 43 63 81 10";

/**
 * Mise en page commune.
 * @param {{ preheader?: string, title: string, body: string, cta?: { label: string, href: string } }} options
 *        body est du HTML déjà échappé.
 */
export function emailLayout({ preheader = "", title, body, cta }) {
  const button = cta
    ? `<p style="margin:28px 0 8px"><a href="${escapeHtml(cta.href)}" style="display:inline-block;background:#0d332b;color:#f7faf8;text-decoration:none;font-weight:600;padding:13px 24px;border-radius:999px">${escapeHtml(cta.label)}</a></p>`
    : "";
  return `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)}</title></head>
<body style="margin:0;background:#f6f7f4;font-family:Arial,Helvetica,sans-serif;color:#0d332b">
<span style="display:none;max-height:0;overflow:hidden">${escapeHtml(preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f7f4;padding:24px 12px">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:20px;overflow:hidden">
<tr><td style="background:#0d332b;padding:22px 32px;color:#f7faf8;font-size:18px;font-weight:700;letter-spacing:-0.02em">Suzali Conseil<span style="color:#b0ff5b">.</span></td></tr>
<tr><td style="padding:32px;font-size:15px;line-height:1.6;color:#2c4640">
<h1 style="margin:0 0 18px;font-size:22px;line-height:1.25;color:#0d332b">${escapeHtml(title)}</h1>
${body}
${button}
</td></tr>
<tr><td style="padding:20px 32px;border-top:1px solid #e3e8e5;font-size:12px;line-height:1.6;color:#4e605b">
Suzali Conseil · 10 rue de la Paix, 75002 Paris<br>
<a href="mailto:${CONTACT_EMAIL}" style="color:#0d332b">${CONTACT_EMAIL}</a> · ${CONTACT_PHONE} · <a href="${SITE_URL}" style="color:#0d332b">suzaliconseil.com</a>
</td></tr>
</table>
</td></tr>
</table>
</body></html>`;
}

/** Bloc récapitulatif d'une offre du catalogue (données de confiance). */
export function offerSummaryHtml(offer) {
  const features = (offer.features || [])
    .map((f) => `<li style="margin:0 0 6px">${escapeHtml(f)}</li>`)
    .join("");
  const price = [offer.price, offer.billing].filter(Boolean).join(" ");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 18px;border:1px solid #e3e8e5;border-radius:14px">
<tr><td style="padding:18px 20px">
<p style="margin:0;font-size:17px;font-weight:700;color:#0d332b">${escapeHtml(offer.name)}</p>
${price ? `<p style="margin:4px 0 0;font-size:15px;font-weight:600;color:#1a4d43">${escapeHtml(price)}</p>` : ""}
${offer.subscription ? `<p style="margin:2px 0 0;font-size:13px;color:#4e605b">${escapeHtml(offer.subscription)}</p>` : ""}
${offer.description ? `<p style="margin:10px 0 0">${escapeHtml(offer.description)}</p>` : ""}
${features ? `<p style="margin:12px 0 6px;font-weight:600;color:#0d332b">Ce qui est inclus</p><ul style="margin:0;padding-left:20px">${features}</ul>` : ""}
</td></tr></table>`;
}

/*
 * Déroulé d'une mission avec téléconseiller dédié. Envoyé uniquement pour les
 * offres de prospection : il serait faux pour un fichier ou un site web.
 */
const MISSION_OFFER_IDS = new Set([
  "contact-pack-lancement",
  "contact-growth-standard",
  "contact-vente-rdv",
  "contact-qualification-leads",
]);

const MISSION_TITLE = "Comment se déroule votre mission";
const MISSION_INTRO =
  "Plutôt que de recruter un téléprospecteur en interne, Suzali Conseil met à votre disposition un téléconseiller dédié pour développer votre activité commerciale.";

const MISSION_STEPS = [
  [
    "Un téléconseiller dédié à votre activité",
    "Votre interlocuteur unique travaille exclusivement pour votre entreprise, en votre nom. Il présente vos produits et services, prend des rendez-vous (visio, téléphone ou en présentiel), relance vos devis, rappelle vos contacts, prospecte de nouveaux comptes et peut aller jusqu'au closing.",
  ],
  [
    "Une mise en place préparée avec vous",
    "Avant le premier appel, nous définissons ensemble le secteur géographique, le script et les cibles.",
  ],
  [
    "Des ajustements en continu",
    "Vous pouvez joindre votre téléconseiller à tout moment. Lors de briefs en visio, nous ajustons ensemble le script, la cible et la méthode de vente.",
  ],
  [
    "Tout le suivi dans votre espace client",
    "Depuis notre CRM SuzaLink, un lien vous donne accès à votre espace : les personnes contactées, le suivi des appels, la transcription de chaque appel et le détail de chaque rendez-vous.",
  ],
];

const MISSION_TERMS = [
  ["Horaires", "du lundi au vendredi, de 9 h à 17 h"],
  ["Engagement", "sans engagement, par période d'un mois, renouvelable autant que vous le souhaitez"],
  ["Facturation", "une seule facture, sans frais cachés"],
];

const hasMission = (offers) => offers.some((offer) => MISSION_OFFER_IDS.has(offer.id));

export function missionHtml(offers) {
  if (!hasMission(offers)) return "";
  const steps = MISSION_STEPS.map(
    ([title, text], i) => `<tr>
<td width="38" valign="top" style="padding:0 0 16px"><div style="width:24px;height:24px;border-radius:12px;background:#b0ff5b;color:#0d332b;font-size:12px;font-weight:700;line-height:24px;text-align:center">${i + 1}</div></td>
<td valign="top" style="padding:0 0 16px"><p style="margin:0;font-weight:700;color:#0d332b">${escapeHtml(title)}</p><p style="margin:2px 0 0">${escapeHtml(text)}</p></td>
</tr>`,
  ).join("");
  const terms = MISSION_TERMS.map(
    ([k, v]) => `<p style="margin:0 0 4px"><strong>${escapeHtml(k)} :</strong> ${escapeHtml(v)}</p>`,
  ).join("");
  return `<h2 style="margin:22px 0 8px;font-size:17px;line-height:1.3;color:#0d332b">${MISSION_TITLE}</h2>
<p style="margin:0 0 18px">${escapeHtml(MISSION_INTRO)}</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${steps}</table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 22px;background:#f6f7f4;border-radius:14px"><tr><td style="padding:16px 20px">${terms}</td></tr></table>`;
}

export function missionText(offers) {
  if (!hasMission(offers)) return "";
  return [
    MISSION_TITLE,
    MISSION_INTRO,
    "",
    ...MISSION_STEPS.map(([title, text], i) => `${i + 1}. ${title}\n${text}`),
    "",
    ...MISSION_TERMS.map(([k, v]) => `${k} : ${v}`),
  ].join("\n");
}

export function offerSummaryText(offer) {
  return [
    `${offer.name} — ${[offer.price, offer.billing].filter(Boolean).join(" ")}`,
    offer.subscription || "",
    offer.description || "",
    ...(offer.features || []).map((f) => `  • ${f}`),
  ]
    .filter(Boolean)
    .join("\n");
}
