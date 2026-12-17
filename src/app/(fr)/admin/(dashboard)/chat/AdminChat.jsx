"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";

/*
 * Messagerie de l'équipe : conversations du chat du site, réponse en direct,
 * prise de main sur l'assistant IA, notifications bureau et sonores.
 */

const LIST_POLL_MS = 5000;
const THREAD_POLL_MS = 3000;
const API = "/admin/api/chat";

const FILTERS = [
  ["open", "Ouvertes"],
  ["closed", "Clôturées"],
  ["all", "Toutes"],
];

const ROLE_LABEL = {
  visitor: "Visiteur",
  assistant: "Assistant IA",
  admin: "Équipe Suzali",
  system: "Système",
};

const timeFormat = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit" });
const dateTimeFormat = new Intl.DateTimeFormat("fr-FR", {
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
});

function formatWhen(value) {
  if (!value) return "";
  const date = new Date(value);
  const diff = Date.now() - date.getTime();
  if (diff < 60_000) return "à l'instant";
  if (diff < 3_600_000) return `il y a ${Math.floor(diff / 60_000)} min`;
  const sameDay = new Date().toDateString() === date.toDateString();
  return sameDay ? timeFormat.format(date) : dateTimeFormat.format(date);
}

const isOnline = (c) => c?.visitorLastSeenAt && Date.now() - new Date(c.visitorLastSeenAt).getTime() < 45_000;

const visitorLabel = (c) => c.visitorName || c.visitorEmail || `Visiteur ${c.id.slice(0, 6)}`;

function urlBase64ToUint8Array(base64) {
  const padding = "=".repeat((4 - (base64.length % 4)) % 4);
  const raw = window.atob((base64 + padding).replace(/-/g, "+").replace(/_/g, "/"));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

function beep() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.4);
    osc.onended = () => ctx.close();
  } catch {
    /* son indisponible */
  }
}

async function api(path, options = {}) {
  const res = await fetch(`${API}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) {
    window.location.href = "/admin/login";
    throw new Error(data.error || "Session expirée");
  }
  if (!res.ok) throw new Error(data.error || "Erreur serveur");
  return data;
}

export default function AdminChat({ initialConversationId, vapidPublicKey, status }) {
  const [filter, setFilter] = useState("open");
  const [conversations, setConversations] = useState([]);
  const [loadingList, setLoadingList] = useState(true);
  const [selectedId, setSelectedId] = useState(initialConversationId);
  const [thread, setThread] = useState(null);
  const [messages, setMessages] = useState([]);
  const [reply, setReply] = useState("");
  const [sending, setSending] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [permission, setPermission] = useState("default");
  const [pushActive, setPushActive] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  const signaturesRef = useRef(null);
  const lastIdRef = useRef(0);
  const selectedRef = useRef(selectedId);
  const threadEndRef = useRef(null);
  const prefsRef = useRef({ soundOn: true, pushActive: false, permission: "default" });

  selectedRef.current = selectedId;
  prefsRef.current = { soundOn, pushActive, permission };

  /* ---------------- Préférences et état des notifications ---------------- */

  useEffect(() => {
    setSoundOn(window.localStorage.getItem("admin-chat-sound") !== "off");
    if ("Notification" in window) setPermission(Notification.permission);
    else setPermission("unsupported");
    if (vapidPublicKey && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .getRegistration("/admin/")
        .then((reg) => reg?.pushManager.getSubscription())
        .then((sub) => setPushActive(Boolean(sub)))
        .catch(() => {});
    }
  }, [vapidPublicKey]);

  const toggleSound = () => {
    setSoundOn((on) => {
      window.localStorage.setItem("admin-chat-sound", on ? "off" : "on");
      return !on;
    });
  };

  const enableNotifications = async () => {
    setError("");
    if (!("Notification" in window)) {
      setError("Ce navigateur ne gère pas les notifications.");
      return;
    }
    const result = await Notification.requestPermission();
    setPermission(result);
    if (result !== "granted") {
      setError("Notifications refusées : autorisez-les dans les réglages du navigateur pour ce site.");
      return;
    }
    if (!vapidPublicKey || !("serviceWorker" in navigator) || !("PushManager" in window)) {
      setNotice("Notifications activées tant que cette page est ouverte (même en arrière-plan).");
      return;
    }
    try {
      const reg = await navigator.serviceWorker.register("/admin-sw.js", { scope: "/admin/" });
      await navigator.serviceWorker.ready;
      const subscription =
        (await reg.pushManager.getSubscription()) ||
        (await reg.pushManager.subscribe({
          userVisibleOnly: true,
          applicationServerKey: urlBase64ToUint8Array(vapidPublicKey),
        }));
      await api("/push", { method: "POST", body: JSON.stringify({ subscription: subscription.toJSON() }) });
      setPushActive(true);
      setNotice("Notifications bureau activées sur ce navigateur, même onglet fermé.");
    } catch (e) {
      setError(`Abonnement aux notifications impossible : ${e.message}`);
    }
  };

  const disablePush = async () => {
    try {
      const reg = await navigator.serviceWorker.getRegistration("/admin/");
      const sub = await reg?.pushManager.getSubscription();
      if (sub) {
        await api("/push", { method: "DELETE", body: JSON.stringify({ endpoint: sub.endpoint }) });
        await sub.unsubscribe();
      }
      setPushActive(false);
      setNotice("Notifications bureau désactivées sur ce navigateur.");
    } catch (e) {
      setError(e.message);
    }
  };

  /* ---------------- Liste des conversations ---------------- */

  const alertNew = useCallback((conversation) => {
    const { soundOn: sound, pushActive: push, permission: perm } = prefsRef.current;
    if (sound) beep();
    // Avec le Web Push actif, le service worker affiche déjà la notification.
    if (!push && perm === "granted") {
      const n = new Notification(`Nouveau message · ${visitorLabel(conversation)}`, {
        body: conversation.lastMessage?.content || "",
        tag: `chat-${conversation.id}`,
        icon: "/icon.svg",
      });
      n.onclick = () => {
        window.focus();
        setSelectedId(conversation.id);
        n.close();
      };
    }
  }, []);

  const loadList = useCallback(async () => {
    try {
      const data = await api(`/conversations?status=${filter}`);
      const list = data.conversations || [];
      const previous = signaturesRef.current;
      const next = new Map();
      for (const c of list) {
        const sig = `${c.unread}|${c.lastMessage?.createdAt || ""}`;
        next.set(c.id, sig);
        const changed = previous && previous.get(c.id) !== sig;
        const viewing = c.id === selectedRef.current && document.visibilityState === "visible";
        if (changed && c.unread > 0 && c.lastMessage?.role === "visitor" && !viewing) alertNew(c);
      }
      signaturesRef.current = next;
      setConversations(list);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoadingList(false);
    }
  }, [filter, alertNew]);

  useEffect(() => {
    signaturesRef.current = null;
    setLoadingList(true);
    loadList();
    const timer = window.setInterval(loadList, LIST_POLL_MS);
    return () => window.clearInterval(timer);
  }, [loadList]);

  const totalUnread = useMemo(
    () => conversations.reduce((sum, c) => sum + (c.id === selectedId ? 0 : c.unread), 0),
    [conversations, selectedId],
  );

  useEffect(() => {
    document.title = `${totalUnread ? `(${totalUnread}) ` : ""}Messagerie | Suzali Admin`;
  }, [totalUnread]);

  /* ---------------- Conversation ouverte ---------------- */

  const mergeMessages = useCallback((incoming) => {
    if (!incoming?.length) return;
    lastIdRef.current = Math.max(lastIdRef.current, ...incoming.map((m) => m.id));
    setMessages((current) => {
      const known = new Set(current.map((m) => m.id));
      return [...current, ...incoming.filter((m) => !known.has(m.id))].sort((a, b) => a.id - b.id);
    });
  }, []);

  const loadThread = useCallback(
    async (id, { reset = false } = {}) => {
      if (!id) return;
      if (reset) lastIdRef.current = 0;
      const visible = document.visibilityState === "visible";
      try {
        const data = await api(`/conversations/${id}?after=${lastIdRef.current}${visible ? "&read=1" : ""}`);
        if (selectedRef.current !== id) return;
        setThread(data.conversation);
        if (reset) setMessages([]);
        mergeMessages(data.messages);
      } catch (e) {
        if (selectedRef.current === id) setError(e.message);
      }
    },
    [mergeMessages],
  );

  useEffect(() => {
    setThread(null);
    setMessages([]);
    setReply("");
    if (!selectedId) return undefined;
    const url = new URL(window.location.href);
    url.searchParams.set("c", selectedId);
    window.history.replaceState(null, "", url);
    loadThread(selectedId, { reset: true });
    const timer = window.setInterval(() => loadThread(selectedId), THREAD_POLL_MS);
    return () => window.clearInterval(timer);
  }, [selectedId, loadThread]);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ block: "end" });
  }, [messages.length]);

  const sendReply = async () => {
    const content = reply.trim();
    if (!content || !selectedId || sending) return;
    setSending(true);
    setError("");
    try {
      const data = await api(`/conversations/${selectedId}/messages`, {
        method: "POST",
        body: JSON.stringify({ content }),
      });
      setReply("");
      setThread(data.conversation);
      mergeMessages(data.messages);
      setNotice(data.emailed ? "Le visiteur a quitté le site : votre réponse lui a aussi été envoyée par email." : "");
      loadList();
    } catch (e) {
      setError(e.message);
    } finally {
      setSending(false);
    }
  };

  const update = async (patch) => {
    if (!selectedId) return;
    setError("");
    try {
      const data = await api(`/conversations/${selectedId}`, { method: "PATCH", body: JSON.stringify(patch) });
      setThread(data.conversation);
      mergeMessages(data.messages);
      loadList();
    } catch (e) {
      setError(e.message);
    }
  };

  /* ---------------- Rendu ---------------- */

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-950">
            Messagerie du chat
            {totalUnread > 0 && (
              <span className="ml-2 rounded-full bg-red-700 px-2 py-0.5 align-middle text-xs font-bold text-white">
                {totalUnread}
              </span>
            )}
          </h1>
          <p className="mt-0.5 text-xs text-slate-600">
            Assistant IA : {status.ai ? "actif" : "inactif (OPENAI_API_KEY manquant)"} · Alertes email :{" "}
            {status.email ? "actives" : "inactives (SMTP non configuré)"} · Notifications bureau hors page :{" "}
            {vapidPublicKey ? (pushActive ? "actives ici" : "disponibles") : "VAPID non configuré"}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {pushActive ? (
            <button type="button" onClick={disablePush} className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50">
              Désactiver les notifications bureau
            </button>
          ) : (
            permission !== "unsupported" && (
              <button
                type="button"
                onClick={enableNotifications}
                className="rounded-lg bg-[#0D332B] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1A4D43]"
              >
                {permission === "granted" && !vapidPublicKey
                  ? "Notifications actives (page ouverte)"
                  : "Activer les notifications bureau"}
              </button>
            )
          )}
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundOn}
            className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-700 hover:bg-gray-50"
          >
            Son : {soundOn ? "activé" : "coupé"}
          </button>
        </div>
      </div>

      {(notice || error) && (
        <div
          role={error ? "alert" : "status"}
          className={`flex items-start justify-between gap-3 rounded-xl px-4 py-3 text-sm ${error ? "bg-red-50 text-red-800" : "bg-emerald-50 text-emerald-900"}`}
        >
          <span>{error || notice}</span>
          <button type="button" onClick={() => (setError(""), setNotice(""))} className="text-xs font-semibold opacity-70 hover:opacity-100">
            Fermer
          </button>
        </div>
      )}

      <div className="grid gap-4 lg:h-[calc(100dvh-230px)] lg:min-h-[520px] lg:grid-cols-[340px_minmax(0,1fr)]">
        {/* Liste */}
        <aside className="flex min-h-0 flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
          <div className="flex gap-1 border-b border-gray-100 p-2">
            {FILTERS.map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`flex-1 rounded-lg px-2 py-1.5 text-xs font-semibold ${filter === key ? "bg-[#0D332B] text-white" : "text-gray-600 hover:bg-gray-50"}`}
              >
                {label}
              </button>
            ))}
          </div>
          <ul className="min-h-0 flex-1 overflow-y-auto max-lg:max-h-80">
            {loadingList && conversations.length === 0 && <li className="p-4 text-sm text-slate-600">Chargement…</li>}
            {!loadingList && conversations.length === 0 && (
              <li className="p-4 text-sm text-slate-600">Aucune conversation pour l&apos;instant.</li>
            )}
            {conversations.map((c) => {
              const active = c.id === selectedId;
              return (
                <li key={c.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(c.id)}
                    className={`block w-full border-b border-gray-50 px-4 py-3 text-left transition-colors ${active ? "bg-emerald-50" : "hover:bg-gray-50"}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex min-w-0 items-center gap-1.5">
                        {isOnline(c) && <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" title="En ligne" />}
                        <span className={`truncate text-sm ${c.unread && !active ? "font-bold text-gray-900" : "font-semibold text-gray-800"}`}>
                          {visitorLabel(c)}
                        </span>
                      </span>
                      <span className="shrink-0 text-[11px] text-slate-600">{formatWhen(c.lastMessage?.createdAt || c.updatedAt)}</span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                      {c.lastMessage ? `${c.lastMessage.role === "visitor" ? "" : `${ROLE_LABEL[c.lastMessage.role]} : `}${c.lastMessage.content}` : ""}
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {c.humanRequestedAt && c.mode !== "human" && (
                        <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-800">Demande un conseiller</span>
                      )}
                      <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${c.mode === "human" ? "bg-[#0D332B] text-white" : "bg-gray-100 text-gray-600"}`}>
                        {c.mode === "human" ? "Équipe" : "IA"}
                      </span>
                      {c.visitorEmail && <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-bold text-blue-700">Email</span>}
                      {c.unread > 0 && !active && (
                        <span className="rounded bg-red-700 px-1.5 py-0.5 text-[10px] font-bold text-white">{c.unread} non lu{c.unread > 1 ? "s" : ""}</span>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Conversation */}
        <section className="flex min-h-[480px] flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5 lg:min-h-0">
          {!selectedId ? (
            <div className="flex flex-1 items-center justify-center p-8 text-sm text-slate-600">
              Sélectionnez une conversation.
            </div>
          ) : (
            <>
              <header className="flex flex-col gap-3 border-b border-gray-100 p-4 md:flex-row md:items-start md:justify-between">
                <div className="min-w-0 text-sm">
                  <p className="font-bold text-gray-900">
                    {thread ? visitorLabel(thread) : "…"}
                    {thread && (
                      <span className={`ml-2 text-xs font-semibold ${isOnline(thread) ? "text-emerald-600" : "text-slate-600"}`}>
                        {isOnline(thread) ? "● en ligne" : `vu ${formatWhen(thread.visitorLastSeenAt)}`}
                      </span>
                    )}
                  </p>
                  {thread && (
                    <p className="mt-1 text-xs text-slate-600">
                      {thread.visitorEmail ? (
                        <a href={`mailto:${thread.visitorEmail}`} className="font-semibold text-blue-700 hover:underline">
                          {thread.visitorEmail}
                        </a>
                      ) : (
                        "Pas d'email laissé"
                      )}
                      {thread.pageUrl && <> · arrivé sur <span className="font-mono">{thread.pageUrl}</span></>}
                      {" · "}ouvert {formatWhen(thread.createdAt)}
                    </p>
                  )}
                </div>
                {thread && (
                  <div className="flex shrink-0 flex-wrap gap-2">
                    {thread.mode === "human" ? (
                      <button type="button" onClick={() => update({ mode: "ai" })} className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50">
                        Rendre la main à l&apos;IA
                      </button>
                    ) : (
                      <button type="button" onClick={() => update({ mode: "human" })} className="rounded-lg bg-[#0D332B] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1A4D43]">
                        Prendre la main
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => update({ status: thread.status === "closed" ? "open" : "closed" })}
                      className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                    >
                      {thread.status === "closed" ? "Rouvrir" : "Clôturer"}
                    </button>
                  </div>
                )}
              </header>

              <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-gray-50/60 p-4">
                {messages.map((m) =>
                  m.role === "system" ? (
                    <p key={m.id} className="mx-auto max-w-lg rounded-lg bg-gray-100 px-3 py-1.5 text-center text-xs text-slate-600">
                      {m.content}
                    </p>
                  ) : (
                    <div key={m.id} className={`flex ${m.role === "visitor" ? "justify-start" : "justify-end"}`}>
                      <div className="max-w-[80%]">
                        <p className={`mb-1 text-[11px] font-semibold text-slate-600 ${m.role === "visitor" ? "" : "text-right"}`}>
                          {ROLE_LABEL[m.role]} · {formatWhen(m.createdAt)}
                        </p>
                        <div
                          className={`whitespace-pre-wrap break-words rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                            m.role === "visitor"
                              ? "rounded-bl-md bg-white text-gray-900 ring-1 ring-gray-200"
                              : m.role === "admin"
                                ? "rounded-br-md bg-[#0D332B] text-white"
                                : "rounded-br-md bg-emerald-100 text-emerald-950"
                          }`}
                        >
                          {m.role === "assistant" ? m.content.replace(/\*\*/g, "") : m.content}
                        </div>
                      </div>
                    </div>
                  ),
                )}
                <div ref={threadEndRef} />
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendReply();
                }}
                className="border-t border-gray-100 p-3"
              >
                <label htmlFor="admin-reply" className="sr-only">
                  Votre réponse
                </label>
                <textarea
                  id="admin-reply"
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      sendReply();
                    }
                  }}
                  rows={3}
                  maxLength={4000}
                  placeholder="Écrivez votre réponse… (Entrée pour envoyer, Maj+Entrée pour aller à la ligne)"
                  className="w-full resize-none rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm outline-none focus:border-[#0D332B] focus:ring-2 focus:ring-emerald-100"
                />
                <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[11px] text-slate-600">
                    Répondre met l&apos;assistant IA en pause sur cette conversation. Si le visiteur a quitté le site et
                    laissé son email, il reçoit aussi votre réponse par email.
                  </p>
                  <button
                    type="submit"
                    disabled={sending || !reply.trim()}
                    className="shrink-0 rounded-lg bg-[#0D332B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1A4D43] disabled:opacity-50"
                  >
                    {sending ? "Envoi…" : "Envoyer"}
                  </button>
                </div>
              </form>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
