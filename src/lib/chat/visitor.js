import { NextResponse } from "next/server";
import { generateAssistantReply, isAiConfigured } from "./ai.js";
import { notifyTeam } from "./notify.js";
import { clientIp, rateLimit } from "../rate-limit.js";
import {
  addMessage,
  cleanText,
  countAssistantRepliesSince,
  countMessages,
  createConversation,
  findEmail,
  getMessages,
  getVisitorConversation,
  hashIp,
  isChatStorageReady,
  isValidEmail,
  touchVisitor,
  updateConversation,
} from "./store.js";

/*
 * Logique des routes /api/chat/* appelées par la bulle du site.
 */

const MAX_AI_REPLIES_PER_CONVERSATION = 40;
const DAILY_AI_LIMIT = Number(process.env.CHAT_DAILY_AI_LIMIT || 400);

export const FALLBACK_REPLY =
  "Notre assistant est momentanément indisponible. Votre message a bien été transmis à l'équipe Suzali : laissez votre email ici pour être recontacté, ou écrivez-nous à contact@suzaliconseil.com.";

const HUMAN_REQUESTED_NOTICE =
  "Un conseiller Suzali a été prévenu et vous répondra ici. En attendant, l'assistant reste disponible. Si vous devez partir, laissez votre email : la réponse vous sera envoyée.";

export const publicMessage = (m) => ({
  id: m.id,
  role: m.role,
  content: m.content,
  createdAt: m.createdAt,
});

export const json = (data, status = 200) =>
  NextResponse.json(data, { status, headers: { "Cache-Control": "no-store" } });

const fail = (error, status) => json({ error }, status);

async function readBody(request) {
  try {
    const body = await request.json();
    return body && typeof body === "object" ? body : {};
  } catch {
    return {};
  }
}

const notifyLater = (conversation, options) =>
  notifyTeam(conversation, options).catch((error) => console.error("chat: alerte équipe", error));

function sanitizePageUrl(value) {
  if (typeof value !== "string") return null;
  return value.startsWith("/") ? value.slice(0, 300) : null;
}

/**
 * Conversation existante (si id + jeton valides) ou nouvelle si `allowCreate`.
 * Retourne { conversation, token? } ou une réponse d'erreur.
 */
async function resolveConversation(request, body, { allowCreate }) {
  if (!(await isChatStorageReady())) return { error: fail("Chat indisponible.", 503) };

  const ip = clientIp(request.headers);
  if (body.conversationId) {
    const conversation = await getVisitorConversation(body.conversationId, body.token);
    if (!conversation) return { error: fail("Conversation introuvable.", 404) };
    return { conversation, ip };
  }
  if (!allowCreate) return { error: fail("Conversation introuvable.", 404) };
  if (!rateLimit(`chat-new:${ip}`, { limit: 6, windowMs: 3_600_000 })) {
    return { error: fail("Trop de conversations ouvertes. Réessayez plus tard.", 429) };
  }
  const { conversation, token } = await createConversation({
    pageUrl: sanitizePageUrl(body.pageUrl),
    ipHash: hashIp(ip),
  });
  return { conversation, token, ip };
}

/* ------------------------------------------------------------------ */

export async function handleStatus() {
  const enabled = await isChatStorageReady();
  return NextResponse.json(
    { enabled, ai: enabled && isAiConfigured() },
    { headers: { "Cache-Control": "public, max-age=300" } },
  );
}

export async function handlePoll(request) {
  const url = new URL(request.url);
  const conversation = await getVisitorConversation(
    url.searchParams.get("c"),
    request.headers.get("x-chat-token"),
  );
  if (!conversation) return fail("Conversation introuvable.", 404);
  await touchVisitor(conversation.id);
  const messages = await getMessages(conversation.id, url.searchParams.get("after"));
  return json({
    messages: messages.map(publicMessage),
    mode: conversation.mode,
    hasEmail: Boolean(conversation.visitorEmail),
    humanRequested: Boolean(conversation.humanRequestedAt),
  });
}

export async function handleSend(request) {
  const body = await readBody(request);
  const content = cleanText(body.content);
  if (!content) return fail("Message vide.", 400);

  const ip = clientIp(request.headers);
  if (
    !rateLimit(`chat-msg:${ip}`, { limit: 15, windowMs: 5 * 60_000 }) ||
    !rateLimit(`chat-msg-h:${ip}`, { limit: 60, windowMs: 3_600_000 })
  ) {
    return fail("Vous envoyez beaucoup de messages : patientez quelques minutes.", 429);
  }

  const resolved = await resolveConversation(request, body, { allowCreate: true });
  if (resolved.error) return resolved.error;
  let { conversation } = resolved;

  const visitorMessage = await addMessage(conversation.id, "visitor", content);
  const out = [visitorMessage];

  // Email écrit dans le message : on le garde pour pouvoir répondre.
  const email = !conversation.visitorEmail ? findEmail(content) : null;
  if (email) conversation = await updateConversation(conversation.id, { visitorEmail: email });

  const visitorCount = await countMessages(conversation.id, "visitor");
  const humanThread = conversation.mode === "human" || Boolean(conversation.humanRequestedAt);
  if (visitorCount === 1) notifyLater(conversation, { reason: "new", text: content });
  else if (email) notifyLater(conversation, { reason: "contact", text: content });
  else if (humanThread) notifyLater(conversation, { reason: "message", text: content });

  if (conversation.mode === "ai") {
    const reply = await assistantReply(conversation, content, visitorCount);
    out.push(reply);
  }

  return json({
    conversationId: conversation.id,
    token: resolved.token,
    mode: conversation.mode,
    hasEmail: Boolean(conversation.visitorEmail),
    messages: out.map(publicMessage),
  });
}

async function assistantReply(conversation, content, visitorCount) {
  let text = null;
  try {
    const startOfDay = new Date();
    startOfDay.setUTCHours(0, 0, 0, 0);
    const underCaps =
      isAiConfigured() &&
      (await countMessages(conversation.id, "assistant")) < MAX_AI_REPLIES_PER_CONVERSATION &&
      (await countAssistantRepliesSince(startOfDay)) < DAILY_AI_LIMIT;
    if (underCaps) {
      const history = await getMessages(conversation.id, 0, 200);
      text = await generateAssistantReply(history);
    }
  } catch (error) {
    console.error("chat: réponse IA impossible", error?.status || "", error?.message || error);
  }

  if (text) return addMessage(conversation.id, "assistant", text);

  // Pas de réponse IA : le message part quand même à l'équipe.
  if (visitorCount > 1) notifyLater(conversation, { reason: "message", text: content });
  return addMessage(conversation.id, "system", FALLBACK_REPLY);
}

export async function handleContact(request) {
  const body = await readBody(request);
  const email = cleanText(body.email, 200).toLowerCase();
  const name = cleanText(body.name, 80);
  if (!isValidEmail(email)) return fail("Adresse email invalide.", 400);

  const ip = clientIp(request.headers);
  if (!rateLimit(`chat-contact:${ip}`, { limit: 5, windowMs: 3_600_000 })) {
    return fail("Trop de tentatives. Réessayez plus tard.", 429);
  }

  const resolved = await resolveConversation(request, body, { allowCreate: true });
  if (resolved.error) return resolved.error;

  const conversation = await updateConversation(resolved.conversation.id, {
    visitorEmail: email,
    visitorName: name || resolved.conversation.visitorName,
  });
  const notice = await addMessage(
    conversation.id,
    "system",
    `Merci${name ? ` ${name}` : ""} ! Nous vous répondrons à ${email}.`,
  );
  notifyLater(conversation, { reason: "contact", text: `${name ? `${name} — ` : ""}${email}` });

  return json({
    conversationId: conversation.id,
    token: resolved.token,
    mode: conversation.mode,
    hasEmail: true,
    messages: [publicMessage(notice)],
  });
}

export async function handleHumanRequest(request) {
  const body = await readBody(request);
  const ip = clientIp(request.headers);
  if (!rateLimit(`chat-human:${ip}`, { limit: 5, windowMs: 3_600_000 })) {
    return fail("Demande déjà envoyée.", 429);
  }

  const resolved = await resolveConversation(request, body, { allowCreate: true });
  if (resolved.error) return resolved.error;
  let { conversation } = resolved;

  const messages = [];
  if (!conversation.humanRequestedAt) {
    conversation = await updateConversation(conversation.id, { humanRequestedAt: new Date(), status: "open" });
    messages.push(await addMessage(conversation.id, "system", HUMAN_REQUESTED_NOTICE));
    notifyLater(conversation, { reason: "human", text: "Le visiteur demande à parler à un conseiller." });
  }

  return json({
    conversationId: conversation.id,
    token: resolved.token,
    mode: conversation.mode,
    hasEmail: Boolean(conversation.visitorEmail),
    humanRequested: true,
    messages: messages.map(publicMessage),
  });
}
