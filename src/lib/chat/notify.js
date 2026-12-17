import { sendMail } from "../mail.js";
import { SITE_URL } from "../seo.js";
import { emailLayout, escapeHtml, textToHtml, CONTACT_EMAIL } from "../email-templates.js";
import { sendPushToTeam } from "./push.js";
import { markNotified } from "./store.js";

/*
 * Alertes de l'équipe quand un visiteur écrit (email + notification bureau),
 * et email au visiteur quand l'équipe lui répond alors qu'il a quitté le site.
 */

const EMAIL_THROTTLE_MS = 10 * 60_000; // un email de suivi au plus toutes les 10 min par conversation

const REASONS = {
  new: { subject: "Nouvelle conversation sur le chat", push: "Nouveau message sur le chat" },
  human: { subject: "Un visiteur demande un conseiller", push: "Un visiteur demande un conseiller" },
  contact: { subject: "Un visiteur a laissé ses coordonnées", push: "Coordonnées laissées sur le chat" },
  message: { subject: "Nouveau message sur le chat", push: "Nouveau message sur le chat" },
};

function teamAddress() {
  return process.env.CHAT_NOTIFY_TO || process.env.LEADS_TO || process.env.CONTACT_TO || process.env.SMTP_USER;
}

export const adminConversationUrl = (id) => `${SITE_URL}/admin/chat?c=${id}`;

const visitorLabel = (c) =>
  c.visitorName || c.visitorEmail || `Visiteur ${String(c.id).slice(0, 6)}`;

/**
 * @param {object} conversation ligne chat_conversations
 * @param {{ reason: "new" | "human" | "contact" | "message", text?: string }} options
 *   reason "message" n'envoie d'email que si le dernier date de plus de 10 min.
 */
export async function notifyTeam(conversation, { reason, text = "" }) {
  const info = REASONS[reason] || REASONS.message;
  const who = visitorLabel(conversation);
  const url = adminConversationUrl(conversation.id);
  const preview = text.length > 140 ? `${text.slice(0, 140)}…` : text;

  const tasks = [
    sendPushToTeam({ title: `${info.push} · ${who}`, body: preview || "Ouvrir la messagerie", url, tag: `chat-${conversation.id}` }),
  ];

  const last = conversation.lastNotifiedAt ? new Date(conversation.lastNotifiedAt).getTime() : 0;
  const shouldEmail = reason !== "message" || Date.now() - last > EMAIL_THROTTLE_MS;
  const to = teamAddress();

  if (shouldEmail && to) {
    const details = [
      ["Visiteur", who],
      conversation.visitorEmail ? ["Email", conversation.visitorEmail] : null,
      conversation.pageUrl ? ["Page", conversation.pageUrl] : null,
    ].filter(Boolean);

    const body = `
${details.map(([k, v]) => `<p style="margin:0 0 4px"><strong>${escapeHtml(k)} :</strong> ${escapeHtml(v)}</p>`).join("")}
${text ? `<div style="margin:18px 0 0;padding:14px 16px;background:#f6f7f4;border-radius:12px">${textToHtml(text)}</div>` : ""}
<p style="margin:18px 0 0;color:#4e605b">Répondez depuis la messagerie : le visiteur voit votre réponse dans le chat, ou la reçoit par email s'il a quitté le site et laissé son adresse.</p>`;

    tasks.push(
      sendMail({
        to,
        replyTo: conversation.visitorEmail || undefined,
        subject: `[Chat] ${info.subject} — ${who}`,
        text: `${info.subject}\n\n${details.map(([k, v]) => `${k} : ${v}`).join("\n")}\n\n${text}\n\nRépondre : ${url}`,
        html: emailLayout({ preheader: preview, title: info.subject, body, cta: { label: "Ouvrir la conversation", href: url } }),
      }).then(() => markNotified(conversation.id)),
    );
  }

  const results = await Promise.allSettled(tasks);
  for (const r of results) if (r.status === "rejected") console.error("chat: notification échouée", r.reason);
}

/** Visiteur considéré comme parti s'il n'a pas interrogé le serveur depuis 90 s. */
export function visitorIsAway(conversation) {
  const seen = conversation.visitorLastSeenAt ? new Date(conversation.visitorLastSeenAt).getTime() : 0;
  return Date.now() - seen > 90_000;
}

/** Envoie la réponse de l'équipe par email au visiteur. Retourne true si envoyée. */
export async function emailReplyToVisitor(conversation, replyText) {
  if (!conversation.visitorEmail) return false;
  const greeting = conversation.visitorName ? `Bonjour ${conversation.visitorName},` : "Bonjour,";
  const body = `<p style="margin:0 0 14px">${escapeHtml(greeting)}</p>
<p style="margin:0 0 14px">Vous nous avez écrit sur le chat de suzaliconseil.com. Voici la réponse de notre équipe :</p>
<div style="margin:0 0 18px;padding:14px 16px;background:#f6f7f4;border-radius:12px">${textToHtml(replyText)}</div>
<p style="margin:0">Vous pouvez répondre directement à cet email, ou reprendre la conversation sur le site.</p>`;
  try {
    await sendMail({
      to: conversation.visitorEmail,
      replyTo: teamAddress() || CONTACT_EMAIL,
      subject: "Réponse de Suzali Conseil à votre message",
      text: `${greeting}\n\nVoici la réponse de notre équipe à votre message sur le chat de suzaliconseil.com :\n\n${replyText}\n\nVous pouvez répondre directement à cet email.\n\nSuzali Conseil\n${CONTACT_EMAIL}`,
      html: emailLayout({ preheader: replyText.slice(0, 120), title: "Réponse à votre message", body, cta: { label: "Reprendre la conversation", href: SITE_URL } }),
    });
    return true;
  } catch (error) {
    console.error("chat: email au visiteur impossible", error);
    return false;
  }
}
