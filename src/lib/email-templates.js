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
export const CONTACT_PHONE = "WhatsApp 06 43 63 81 10";

/**
 * Mise en page commune.
 * @param {{ preheader?: string, title: string, body: string, cta?: { label: string, href: string } }} options
 *        body est du HTML déjà échappé.
 */
export function emailLayout({ preheader = "", title, body, cta, responsive = false }) {
  // Outlook ignore max-width : un tableau fantôme fixe la largeur. Le style réduit les marges sur mobile.
  const mobileStyle = responsive
    ? `<style>@media only screen and (max-width:480px){.sc-pad{padding-left:18px!important;padding-right:18px!important}.sc-box{padding-left:16px!important;padding-right:16px!important}}</style>`
    : "";
  const msoOpen = responsive
    ? `<!--[if mso]><table role="presentation" width="600" cellpadding="0" cellspacing="0" align="center"><tr><td><![endif]-->`
    : "";
  const msoClose = responsive ? `<!--[if mso]></td></tr></table><![endif]-->` : "";
  const pad = responsive ? ` class="sc-pad"` : "";
  const button = cta
    ? `<p style="margin:28px 0 8px"><a href="${escapeHtml(cta.href)}" style="display:inline-block;background:#0d332b;color:#f7faf8;text-decoration:none;font-weight:600;padding:13px 24px;border-radius:999px">${escapeHtml(cta.label)}</a></p>`
    : "";
  return `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)}</title>${mobileStyle}</head>
<body style="margin:0;background:#f6f7f4;font-family:Arial,Helvetica,sans-serif;color:#0d332b">
<span style="display:none;max-height:0;overflow:hidden">${escapeHtml(preheader)}</span>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f6f7f4;padding:24px 12px">
<tr><td align="center">
${msoOpen}<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:20px;overflow:hidden">
<tr><td${pad} bgcolor="#0d332b" style="background:#0d332b;padding:22px 32px;color:#f7faf8;font-size:18px;font-weight:700;letter-spacing:-0.02em">Suzali Conseil<span style="color:#b0ff5b">.</span></td></tr>
<tr><td${pad} style="padding:32px;font-size:15px;line-height:1.6;color:#2c4640">
<h1 style="margin:0 0 18px;font-size:22px;line-height:1.25;color:#0d332b">${escapeHtml(title)}</h1>
${body}
${button}
</td></tr>
<tr><td${pad} style="padding:20px 32px;border-top:1px solid #e3e8e5;font-size:12px;line-height:1.6;color:#4e605b">
Suzali Conseil · 10 rue de la Paix, 75002 Paris<br>
<a href="mailto:${CONTACT_EMAIL}" style="color:#0d332b">${CONTACT_EMAIL}</a> · ${CONTACT_PHONE} · <a href="${SITE_URL}" style="color:#0d332b">suzaliconseil.com</a>
</td></tr>
</table>${msoClose}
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
