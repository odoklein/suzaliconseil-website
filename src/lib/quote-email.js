/*
 * Devis envoyé par email après une demande d'offre. Les offres viennent du
 * catalogue (données de confiance) ; tout texte du visiteur passe par escapeHtml.
 * Mise en page en tableaux pour Gmail, Outlook et Apple Mail.
 */
import { CONTACT_EMAIL, CONTACT_PHONE, emailLayout, escapeHtml } from "./email-templates.js";
import { SITE_URL } from "./seo.js";

/** Lien officiel de réservation (le même que la fenêtre de rendez-vous du site). */
const VISIO_URL = "https://cal.eu/suzali-conseil";

const PACK_ID = "contact-pack-lancement";

/* Texte propre au devis du Pack Lancement ; le prix reste celui du catalogue. */
const PACK_QUOTE = {
  billing: "HT/mois — Pour une durée de 3 mois maximum.",
  description: "L'offre destinée aux startups et petites PME.",
  features: [
    "Création du script d'appels et de l'argumentaire commercial.",
    "Création de votre base de données de 1 000 contacts ciblés selon vos critères : zone géographique, secteur d'activité et type d'interlocuteur.",
    "Campagne emailing de 1 000 e-mails.",
    "Accès à votre espace client avec suivi en temps réel.",
    "Système de téléphonie VoIP et SMS.",
  ],
};

/* Offres opérées par un téléconseiller dédié : seules concernées par le déroulement. */
const MISSION_OFFER_IDS = new Set([
  PACK_ID,
  "contact-growth-standard",
  "contact-vente-rdv",
  "contact-qualification-leads",
]);

const MISSION_INTRO =
  "Plutôt que de recruter un téléprospecteur, Suzali Conseil vous propose un téléconseiller dédié pour développer votre activité commerciale.";

const STEPS = [
  [
    "Une mise en place préparée avec vous en visio",
    "Avant le premier appel, nous définissons ensemble votre secteur géographique, vos cibles, votre argumentaire commercial et vos méthodes de vente. Nous vous présentons également votre téléconseiller dédié lors d'une visioconférence.",
  ],
  [
    "Un téléconseiller dédié à votre activité",
    "Votre interlocuteur unique travaille exclusivement pour votre entreprise, en votre nom. Il présente vos produits et services, prend des rendez-vous en visio, par téléphone ou en présentiel, relance vos devis, rappelle vos contacts, prospecte de nouveaux comptes et peut aller jusqu'au closing.",
  ],
  [
    "Des ajustements en continu",
    "Vous pouvez joindre votre téléconseiller à tout moment pendant ses horaires de travail. Lors de briefs en visio, nous ajustons ensemble le script, la cible et la méthode de vente.",
  ],
  [
    "Tout le suivi dans votre espace client",
    "Depuis notre CRM SuzaLink, un lien vous donne accès à votre espace client : les personnes contactées, le suivi des appels, la transcription de chaque appel et le détail des rendez-vous.",
  ],
];

/* Conditions du Pack Lancement. Non reprises pour les offres facturées au RDV ou au lead. */
const TERMS = [
  ["Horaires", "du lundi au vendredi, de 9 h à 17 h, avec une pause déjeuner de 1 h 30."],
  ["Engagement", "sans engagement, par période d'un mois."],
  ["Facturation", "facturation mensuelle, sans frais cachés."],
];

const CLOSING = "Nous restons à votre écoute pour toute question complémentaire.";
const PRICE_NOTE = "Prix hors taxes, tels qu'affichés sur suzaliconseil.com le jour de votre demande.";

/** Un devis n'a de sens que si chaque offre demandée a un prix affiché. */
export const isQuotable = (offers) =>
  offers.length > 0 && offers.every((offer) => offer.price && offer.price !== "Sur devis");

const quoted = (offer) => (offer.id === PACK_ID ? { ...offer, ...PACK_QUOTE } : offer);
const hasMission = (offers) => offers.some((o) => MISSION_OFFER_IDS.has(o.id));
const hasPack = (offers) => offers.some((o) => o.id === PACK_ID);

const clientDetails = ({ fullName, companyName, phone }) =>
  [
    ["Nom", fullName],
    companyName ? ["Société", companyName] : null,
    phone ? ["Téléphone", phone] : null,
  ].filter(Boolean);

/* Aucun parcours de commande en ligne n'existe : la commande part par email, pré-remplie. */
export function orderLink({ offers, fullName, companyName, phone }) {
  const subject = `Commande : ${offers.map((o) => o.name).join(" + ")}`;
  const body = [
    "Bonjour,",
    "",
    "Je souhaite commander :",
    ...offers.map(quoted).map((o) => `- ${o.name} : ${o.price} ${o.billing || ""}`.trim()),
    "",
    ...clientDetails({ fullName, companyName, phone }).map(([k, v]) => `${k} : ${v}`),
  ].join("\r\n");
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/* Mots clés surlignés dans la couleur d'accent, texte foncé pour rester lisible. */
const KEYWORDS = [
  "téléconseiller dédié",
  "script d'appels",
  "argumentaire commercial",
  "1 000 contacts ciblés",
  "1 000 e-mails",
  "espace client",
  "temps réel",
  "VoIP et SMS",
  "en visio",
  "en votre nom",
  "closing",
  "CRM SuzaLink",
  "transcription de chaque appel",
  "sans engagement",
  "sans frais cachés",
];
const KEYWORD_PATTERN = new RegExp(KEYWORDS.map((k) => escapeHtml(k)).join("|"), "g");
const rich = (text) =>
  escapeHtml(text).replace(
    KEYWORD_PATTERN,
    (k) => `<strong style="background-color:#b0ff5b;color:#0d332b;padding:0 3px;border-radius:3px">${k}</strong>`,
  );

/* Titre de section : pastille sombre, texte accent. */
const heading = (text) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:32px 0 16px;border-collapse:separate"><tr><td bgcolor="#0d332b" style="background:#0d332b;border-radius:999px;padding:7px 18px"><h2 style="margin:0;font-size:15px;line-height:1.3;color:#b0ff5b">${text}</h2></td></tr></table>`;

function offerHtml(raw) {
  const offer = quoted(raw);
  const features = (offer.features || [])
    .map(
      (f) =>
        `<tr><td width="16" valign="top" style="padding:0 0 10px;font-weight:700;color:#1a4d43">&#10003;</td><td valign="top" style="padding:0 0 10px">${rich(f)}</td></tr>`,
    )
    .join("");
  const intro = MISSION_OFFER_IDS.has(offer.id)
    ? `<p style="margin:12px 0 0">${rich(MISSION_INTRO)}</p>`
    : "";
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:22px 0 0;border:1px solid #e3e8e5;border-radius:14px;border-collapse:separate">
<tr><td class="sc-box" bgcolor="#0d332b" style="background:#0d332b;border-radius:13px 13px 0 0;padding:22px 24px;color:#f7faf8">
<p style="margin:0"><span style="display:inline-block;background:#b0ff5b;color:#0d332b;font-size:18px;line-height:1.3;font-weight:700;padding:5px 14px;border-radius:999px">${escapeHtml(offer.name)}</span></p>
<p style="margin:10px 0 0;font-size:34px;line-height:1.15;font-weight:700;color:#b0ff5b">${escapeHtml(offer.price)}</p>
${offer.billing ? `<p style="margin:4px 0 0;font-size:14px;color:#f7faf8">${escapeHtml(offer.billing)}</p>` : ""}
${offer.subscription ? `<p style="margin:4px 0 0;font-size:13px;color:#f7faf8">${escapeHtml(offer.subscription)}</p>` : ""}
</td></tr>
<tr><td class="sc-box" style="padding:20px 24px 14px">
${offer.description ? `<p style="margin:0;font-weight:700;font-size:16px;color:#1a4d43">${escapeHtml(offer.description)}</p>` : ""}
${intro}
${features ? `<p style="margin:20px 0 12px;font-weight:700;color:#0d332b"><span style="border-bottom:3px solid #b0ff5b">Ce qui est inclus</span></p><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${features}</table>` : ""}
</td></tr></table>`;
}

function stepsHtml() {
  const rows = STEPS.map(
    ([title, text], i) => `<tr>
<td width="46" valign="top" style="padding:0 0 18px"><div style="width:32px;height:32px;border-radius:16px;background:#b0ff5b;color:#0d332b;font-size:13px;font-weight:700;line-height:32px;text-align:center">0${i + 1}</div></td>
<td valign="top" style="padding:0 0 18px"><p style="margin:0;font-weight:700;font-size:16px;color:#1a4d43">${escapeHtml(title)}</p><p style="margin:4px 0 0">${rich(text)}</p></td>
</tr>`,
  ).join("");
  return `${heading("Le déroulement")}<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>`;
}

const lines = (pairs, highlight = false) =>
  pairs
    .map(([k, v]) => `<p style="margin:0 0 6px"><strong style="color:#1a4d43">${escapeHtml(k)} :</strong> ${highlight ? rich(v) : escapeHtml(v)}</p>`)
    .join("");

const box = (content, style) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;border-radius:14px;${style}"><tr><td class="sc-box" style="padding:18px 22px 12px">${content}</td></tr></table>`;

function actionsHtml(details) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:28px 0 0">
<tr><td align="center">
<table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse:separate"><tr>
<td align="center" bgcolor="#b0ff5b" style="background:#b0ff5b;border-radius:999px"><a href="${escapeHtml(orderLink(details))}" style="display:inline-block;padding:16px 56px;font-size:17px;font-weight:700;color:#0d332b;text-decoration:none">Commander</a></td>
</tr></table>
</td></tr>
<tr><td align="center" style="padding:16px 0 4px"><a href="${VISIO_URL}" style="font-weight:600;color:#0d332b;text-decoration:underline">Planifier une visioconférence</a></td></tr>
</table>`;
}

export function quoteHtml({ fullName, offers, phone, companyName }) {
  const details = { offers, fullName, companyName, phone };
  const body = `<p style="margin:0">Bonjour ${escapeHtml(fullName)},</p>
${offers.map(offerHtml).join("")}
${hasMission(offers) ? stepsHtml() : ""}
${hasPack(offers) ? heading("Conditions de la prestation") + box(lines(TERMS, true), "background:#f6f7f4;border-left:5px solid #b0ff5b") : ""}
${heading("Vos coordonnées")}
${box(lines(clientDetails(details)), "border:1px solid #e3e8e5;border-left:5px solid #1a4d43")}
<p style="margin:26px 0 0">${CLOSING}</p>
${actionsHtml(details)}
<p style="margin:22px 0 0;font-size:12px;color:#4e605b">${PRICE_NOTE}</p>`;

  return emailLayout({
    preheader: `Votre devis : ${offers.map((o) => o.name).join(" + ")}`,
    title: "Votre devis",
    body,
    responsive: true,
  });
}

export function quoteText({ fullName, offers, phone, companyName }) {
  const details = { offers, fullName, companyName, phone };
  const offerBlocks = offers.map(quoted).map((o) =>
    [
      o.name,
      `${o.price} ${o.billing || ""}`.trim(),
      o.subscription || "",
      o.description || "",
      MISSION_OFFER_IDS.has(o.id) ? MISSION_INTRO : "",
      "Ce qui est inclus :",
      ...(o.features || []).map((f) => `  • ${f}`),
    ]
      .filter(Boolean)
      .join("\n"),
  );
  return [
    "VOTRE DEVIS",
    `Bonjour ${fullName},`,
    offerBlocks.join("\n\n"),
    hasMission(offers)
      ? ["Le déroulement", ...STEPS.map(([t, x], i) => `0${i + 1} — ${t}\n${x}`)].join("\n\n")
      : "",
    hasPack(offers) ? ["Conditions de la prestation", ...TERMS.map(([k, v]) => `${k} : ${v}`)].join("\n") : "",
    ["Vos coordonnées", ...clientDetails(details).map(([k, v]) => `${k} : ${v}`)].join("\n"),
    CLOSING,
    `Commander : écrivez-nous à ${CONTACT_EMAIL}\nPlanifier une visioconférence : ${VISIO_URL}`,
    PRICE_NOTE,
    `Suzali Conseil\n${CONTACT_EMAIL} · ${CONTACT_PHONE} · ${SITE_URL}`,
  ]
    .filter(Boolean)
    .join("\n\n");
}
