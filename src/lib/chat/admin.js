import { getAdminSession } from "../admin-auth.js";
import { json } from "./visitor.js";
import {
  addMessage,
  cleanText,
  getConversation,
  getMessages,
  isChatStorageReady,
  listConversationsForAdmin,
  updateConversation,
} from "./store.js";
import { emailReplyToVisitor, visitorIsAway } from "./notify.js";
import { deleteSubscription, saveSubscription } from "./push.js";

/*
 * Logique des routes /admin/api/chat/* (messagerie de l'équipe). Chaque route
 * vérifie la session admin : le cookie n'est envoyé que sous /admin.
 */

const UNAUTHORIZED = () => json({ error: "Session expirée : reconnectez-vous." }, 401);

export const TAKEOVER_NOTICE = "Un conseiller Suzali a rejoint la conversation.";
export const HANDBACK_NOTICE = "L'assistant IA reprend la conversation. Un conseiller reste joignable.";

async function guard() {
  if (!(await getAdminSession())) return UNAUTHORIZED();
  if (!(await isChatStorageReady())) return json({ error: "Tables du chat absentes (docs/chat-tables.sql)." }, 503);
  return null;
}

const adminMessage = (m) => ({ id: m.id, role: m.role, content: m.content, createdAt: m.createdAt });

function conversationView(c) {
  return {
    id: c.id,
    mode: c.mode,
    status: c.status,
    visitorName: c.visitorName,
    visitorEmail: c.visitorEmail,
    pageUrl: c.pageUrl,
    humanRequestedAt: c.humanRequestedAt,
    visitorLastSeenAt: c.visitorLastSeenAt,
    createdAt: c.createdAt,
    updatedAt: c.updatedAt,
  };
}

export async function handleList(request) {
  const denied = await guard();
  if (denied) return denied;
  const status = new URL(request.url).searchParams.get("status");
  const conversations = await listConversationsForAdmin({
    status: ["open", "closed", "all"].includes(status) ? status : "open",
  });
  return json({ conversations, serverTime: new Date().toISOString() });
}

export async function handleThread(request, id) {
  const denied = await guard();
  if (denied) return denied;
  const url = new URL(request.url);
  let conversation = await getConversation(id);
  if (!conversation) return json({ error: "Conversation introuvable." }, 404);
  const messages = await getMessages(id, url.searchParams.get("after"), 500);
  if (url.searchParams.get("read") === "1") {
    conversation = await updateConversation(id, { adminLastReadAt: new Date(), updatedAt: conversation.updatedAt });
  }
  return json({ conversation: conversationView(conversation), messages: messages.map(adminMessage) });
}

export async function handleReply(request, id) {
  const denied = await guard();
  if (denied) return denied;
  const body = await request.json().catch(() => ({}));
  const content = cleanText(body.content, 4000);
  if (!content) return json({ error: "Message vide." }, 400);

  let conversation = await getConversation(id);
  if (!conversation) return json({ error: "Conversation introuvable." }, 404);

  const created = [];
  if (conversation.mode !== "human") {
    conversation = await updateConversation(id, { mode: "human" });
    created.push(await addMessage(id, "system", TAKEOVER_NOTICE));
  }
  created.push(await addMessage(id, "admin", content));
  conversation = await updateConversation(id, { adminLastReadAt: new Date(), status: "open" });

  // Visiteur parti : la réponse lui est aussi envoyée par email s'il en a laissé un.
  const emailed = visitorIsAway(conversation) ? await emailReplyToVisitor(conversation, content) : false;

  return json({ conversation: conversationView(conversation), messages: created.map(adminMessage), emailed });
}

export async function handleUpdate(request, id) {
  const denied = await guard();
  if (denied) return denied;
  const body = await request.json().catch(() => ({}));
  let conversation = await getConversation(id);
  if (!conversation) return json({ error: "Conversation introuvable." }, 404);

  const patch = {};
  const created = [];
  if (["ai", "human"].includes(body.mode) && body.mode !== conversation.mode) {
    patch.mode = body.mode;
    created.push(await addMessage(id, "system", body.mode === "human" ? TAKEOVER_NOTICE : HANDBACK_NOTICE));
  }
  if (["open", "closed"].includes(body.status)) patch.status = body.status;
  if (Object.keys(patch).length) conversation = await updateConversation(id, patch);

  return json({ conversation: conversationView(conversation), messages: created.map(adminMessage) });
}

export async function handlePush(request) {
  const denied = await guard();
  if (denied) return denied;
  const body = await request.json().catch(() => ({}));
  try {
    if (request.method === "DELETE") await deleteSubscription(body.endpoint);
    else await saveSubscription(body.subscription);
  } catch (error) {
    return json({ error: error.message || "Abonnement impossible." }, 400);
  }
  return json({ ok: true });
}
