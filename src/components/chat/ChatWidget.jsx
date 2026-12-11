"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUp, Mail, MessageCircle, UserRound, X } from "lucide-react";

/*
 * Bulle de chat du site : assistant IA (OpenAI) + messagerie de l'équipe.
 * Chargée après la page (next/dynamic) et affichée seulement si le serveur
 * répond que le chat est prêt. La conversation est gardée dans ce navigateur
 * (id + jeton dans localStorage) pour que les réponses de l'équipe arrivent ici.
 */

const STORAGE_KEY = "suzali-chat";
const POLL_OPEN_MS = 4000;
const POLL_CLOSED_MS = 20000;

const SUGGESTIONS = [
  "Quelle offre pour démarrer ma prospection ?",
  "Que comprend le Pack Lancement ?",
  "Comment se passe la prise de rendez-vous ?",
];

const WELCOME =
  "Salut 👋 Je suis l'assistant de Suzali Conseil. Une question sur nos offres de prospection B2B ou nos services digitaux ? Je vous réponds tout de suite, et un conseiller peut prendre le relais.";

// Easing maison (DESIGN.md) et ressort des « pops ».
const EASE = [0.16, 1, 0.3, 1];
const POP = { type: "spring", stiffness: 420, damping: 24, mass: 0.8 };
const TEASER_KEY = "suzali-chat-teaser-seen";
const TEASER_DELAY_MS = 2500;
const TEASER_TYPING_MS = 1100;
const TEASER_VISIBLE_MS = 14000;

function loadSession() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const data = raw ? JSON.parse(raw) : null;
    return data?.conversationId && data?.token ? data : null;
  } catch {
    return null;
  }
}

function saveSession(session) {
  try {
    if (session) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* navigation privée : la conversation durera le temps de la page */
  }
}

export default function ChatWidget() {
  const pathname = usePathname();
  const [enabled, setEnabled] = useState(false);
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState(null);
  const [messages, setMessages] = useState([]);
  const [mode, setMode] = useState("ai");
  const [hasEmail, setHasEmail] = useState(false);
  const [humanRequested, setHumanRequested] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [unread, setUnread] = useState(0);
  const [showContact, setShowContact] = useState(false);
  // Petit message « Salut 👋 » au-dessus du bouton : hidden → typing → shown.
  const [teaser, setTeaser] = useState("hidden");
  const reduceMotion = useReducedMotion();

  const lastIdRef = useRef(0);
  const openRef = useRef(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  openRef.current = open;

  // 1. Le chat est-il prêt ? (réponse mise en cache 5 min par le navigateur)
  useEffect(() => {
    let cancelled = false;
    const check = () =>
      fetch("/api/chat/status")
        .then((r) => (r.ok ? r.json() : { enabled: false }))
        .then((data) => !cancelled && setEnabled(Boolean(data.enabled)))
        .catch(() => {});
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(check, { timeout: 3000 })
      : window.setTimeout(check, 1500);
    setSession(loadSession());
    return () => {
      cancelled = true;
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
      else window.clearTimeout(idle);
    };
  }, []);

  const knownIdsRef = useRef(new Set());

  const mergeMessages = useCallback((incoming, { countUnread = false } = {}) => {
    const fresh = (incoming || []).filter((m) => !knownIdsRef.current.has(m.id));
    if (!fresh.length) return;
    fresh.forEach((m) => knownIdsRef.current.add(m.id));
    lastIdRef.current = Math.max(lastIdRef.current, ...fresh.map((m) => m.id));
    if (countUnread && !openRef.current) {
      const replies = fresh.filter((m) => m.role === "admin").length;
      if (replies) setUnread((n) => n + replies);
    }
    setMessages((current) =>
      [...current.filter((m) => !m.pending && !fresh.some((f) => f.id === m.id)), ...fresh].sort(
        (a, b) => a.id - b.id,
      ),
    );
  }, []);

  const applyMeta = useCallback((data) => {
    if (data.mode) setMode(data.mode);
    if (typeof data.hasEmail === "boolean") setHasEmail(data.hasEmail);
    if (typeof data.humanRequested === "boolean") setHumanRequested(data.humanRequested);
  }, []);

  // 2. Récupère les nouveaux messages (réponses de l'équipe).
  const poll = useCallback(
    async (current, { countUnread = true } = {}) => {
      if (!current) return;
      try {
        const res = await fetch(
          `/api/chat/messages?c=${encodeURIComponent(current.conversationId)}&after=${lastIdRef.current}`,
          { headers: { "x-chat-token": current.token }, cache: "no-store" },
        );
        if (res.status === 404) {
          // Conversation supprimée ou jeton invalide : on repart de zéro.
          saveSession(null);
          setSession(null);
          setMessages([]);
          knownIdsRef.current = new Set();
          lastIdRef.current = 0;
          return;
        }
        if (!res.ok) return;
        const data = await res.json();
        applyMeta(data);
        mergeMessages(data.messages, { countUnread });
      } catch {
        /* réseau coupé : nouvel essai au prochain tour */
      }
    },
    [applyMeta, mergeMessages],
  );

  // Historique au premier affichage d'une conversation existante.
  useEffect(() => {
    if (enabled && session && lastIdRef.current === 0) poll(session, { countUnread: false });
  }, [enabled, session, poll]);

  // Sondage : rapide quand la bulle est ouverte, lent sinon, arrêté onglet caché.
  useEffect(() => {
    if (!enabled || !session) return undefined;
    let timer;
    const tick = async () => {
      if (document.visibilityState === "visible") await poll(session);
      timer = window.setTimeout(tick, openRef.current ? POLL_OPEN_MS : POLL_CLOSED_MS);
    };
    timer = window.setTimeout(tick, open ? POLL_OPEN_MS : POLL_CLOSED_MS);
    const onVisible = () => document.visibilityState === "visible" && poll(session);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [enabled, session, open, poll]);

  // Le « Salut 👋 » apparaît une fois par visite, si la personne n'a pas encore écrit.
  useEffect(() => {
    if (!enabled || open || session) return undefined;
    try {
      if (window.sessionStorage.getItem(TEASER_KEY)) return undefined;
    } catch {
      /* stockage indisponible : on affiche quand même */
    }
    const timers = [
      window.setTimeout(() => setTeaser("typing"), TEASER_DELAY_MS),
      window.setTimeout(() => setTeaser("shown"), TEASER_DELAY_MS + TEASER_TYPING_MS),
      window.setTimeout(() => dismissTeaser(), TEASER_DELAY_MS + TEASER_TYPING_MS + TEASER_VISIBLE_MS),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [enabled, open, session]);

  function dismissTeaser() {
    setTeaser("hidden");
    try {
      window.sessionStorage.setItem(TEASER_KEY, "1");
    } catch {
      /* rien */
    }
  }

  useEffect(() => {
    if (open) {
      dismissTeaser();
      setUnread(0);
      window.setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, open, sending, showContact]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const post = async (path, payload) => {
    const res = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        conversationId: session?.conversationId,
        token: session?.token,
        pageUrl: window.location.pathname,
      }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "Une erreur est survenue. Réessayez.");
    if (data.token && data.conversationId) {
      const next = { conversationId: data.conversationId, token: data.token };
      saveSession(next);
      setSession(next);
    }
    applyMeta(data);
    mergeMessages(data.messages);
    return data;
  };

  const send = async (text) => {
    const content = (text ?? input).trim();
    if (!content || sending) return;
    setError("");
    setInput("");
    setSending(true);
    setMessages((current) => [
      ...current,
      { id: Number.MAX_SAFE_INTEGER, role: "visitor", content, pending: true },
    ]);
    try {
      await post("/api/chat/messages", { content });
    } catch (e) {
      setMessages((current) => current.filter((m) => !m.pending));
      setInput(content);
      setError(e.message);
    } finally {
      setSending(false);
    }
  };

  const requestHuman = async () => {
    setError("");
    setSending(true);
    try {
      await post("/api/chat/human", {});
      if (!hasEmail) setShowContact(true);
    } catch (e) {
      setError(e.message);
    } finally {
      setSending(false);
    }
  };

  const submitContact = async (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setError("");
    setSending(true);
    try {
      await post("/api/chat/contact", { name: form.get("name"), email: form.get("email") });
      setShowContact(false);
    } catch (e) {
      setError(e.message);
    } finally {
      setSending(false);
    }
  };

  if (!enabled || pathname?.startsWith("/admin") || pathname?.startsWith("/portal")) return null;

  const teamMode = mode === "human";

  return (
    <>
      {/* « Salut 👋 » */}
      <AnimatePresence>
        {teaser !== "hidden" && !open && (
          <motion.div
            key="teaser"
            role="status"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.6, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.88, y: 8, transition: { duration: 0.18, ease: "easeIn" } }}
            transition={reduceMotion ? { duration: 0.2 } : POP}
            style={{ transformOrigin: "bottom right" }}
            className="fixed bottom-[5.25rem] right-4 z-[9980] w-[min(17.5rem,calc(100vw-2rem))] md:bottom-[6.25rem] md:right-6"
          >
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="block w-full rounded-[20px] rounded-br-[6px] bg-white px-4 py-3.5 pr-9 text-left text-[#0D332B] shadow-[0_24px_50px_-18px_rgba(13,51,43,0.45)] ring-1 ring-[#0D332B]/10 transition-shadow hover:shadow-[0_28px_60px_-18px_rgba(13,51,43,0.55)]"
            >
              <AnimatePresence mode="wait" initial={false}>
                {teaser === "typing" ? (
                  <motion.span key="dots" exit={{ opacity: 0, transition: { duration: 0.12 } }} className="flex h-10 items-center">
                    <TypingDots />
                  </motion.span>
                ) : (
                  <motion.span
                    key="text"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="block"
                  >
                    <span className="block font-heading text-[17px] font-semibold tracking-[-0.02em]">
                      Salut{" "}
                      <motion.span
                        aria-hidden="true"
                        className="inline-block origin-[70%_80%]"
                        animate={reduceMotion ? undefined : { rotate: [0, 18, -8, 16, -4, 10, 0] }}
                        transition={{ duration: 1.4, delay: 0.25, ease: "easeInOut" }}
                      >
                        👋
                      </motion.span>
                    </span>
                    <span className="mt-1 block text-[14px] leading-snug text-[#4E605B]">
                      Une question sur nos offres ? Je vous réponds tout de suite.
                    </span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
            <button
              type="button"
              onClick={dismissTeaser}
              aria-label="Masquer le message"
              className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full text-[#4E605B] transition-colors hover:bg-[#F1F4F2] hover:text-[#0D332B]"
            >
              <X size={14} aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lanceur */}
      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="suzali-chat-panel"
        aria-label={open ? "Fermer le chat" : "Ouvrir le chat avec Suzali Conseil"}
        initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.4, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={reduceMotion ? { duration: 0.2 } : { ...POP, delay: 0.15 }}
        whileHover={reduceMotion ? undefined : { y: -3, scale: 1.03 }}
        whileTap={reduceMotion ? undefined : { scale: 0.94 }}
        className={`fixed bottom-4 right-4 z-[9980] flex h-14 items-center gap-2.5 rounded-full bg-[#0D332B] pl-4 pr-5 text-sm font-semibold text-[#F7FAF8] shadow-[0_20px_40px_-14px_rgba(13,51,43,0.65)] ring-1 ring-white/10 transition-colors duration-300 hover:bg-[#1A4D43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0FF5B] md:bottom-6 md:right-6 ${
          open ? "max-sm:hidden" : ""
        }`}
      >
        {!open && <span aria-hidden="true" className="chat-pulse pointer-events-none absolute inset-0 rounded-full" />}
        <span className="relative flex h-5 w-5 items-center justify-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "close" : "chat"}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, rotate: -90, scale: 0.5 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, rotate: 90, scale: 0.5 }}
              transition={{ duration: 0.22, ease: EASE }}
              className="flex"
            >
              {open ? <X size={20} aria-hidden="true" /> : <MessageCircle size={20} aria-hidden="true" />}
            </motion.span>
          </AnimatePresence>
          {!open && (
            <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#B0FF5B] ring-2 ring-[#0D332B]" />
          )}
        </span>
        <span className="relative hidden sm:inline">{open ? "Fermer" : "Une question ?"}</span>
        <AnimatePresence>
          {unread > 0 && !open && (
            <motion.span
              key="unread"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              transition={POP}
              className="relative ml-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B0FF5B] px-1.5 text-[11px] font-bold text-[#0D332B] tabular-nums"
            >
              {unread}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
      {open && (
        <motion.section
          key="panel"
          id="suzali-chat-panel"
          role="dialog"
          aria-label="Chat avec Suzali Conseil"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 28, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.97, transition: { duration: 0.2, ease: [0.4, 0, 1, 1] } }}
          transition={{ duration: 0.45, ease: EASE }}
          style={{ transformOrigin: "bottom right" }}
          className="fixed inset-0 z-[9985] flex flex-col overflow-hidden bg-[#FCFDFC] text-[#0D332B] sm:inset-auto sm:bottom-24 sm:right-4 sm:h-[min(620px,calc(100dvh-8rem))] sm:w-[390px] sm:rounded-[22px] sm:shadow-[0_50px_90px_-40px_rgba(0,0,0,0.55)] sm:ring-1 sm:ring-[#0D332B]/10 md:right-6"
        >
          {/* En-tête */}
          <header className="flex shrink-0 items-start justify-between gap-3 bg-[#0D332B] px-5 pb-4 pt-5 text-[#F7FAF8]">
            <div className="min-w-0">
              <p className="font-heading text-lg font-semibold tracking-[-0.03em]">Suzali Conseil</p>
              <p className="mt-0.5 flex items-center gap-2 text-[13px] text-[#B9CBC4]">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#B0FF5B]" aria-hidden="true" />
                {teamMode ? "Vous échangez avec l'équipe" : "Assistant IA · réponse immédiate"}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Fermer le chat"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 transition-colors hover:bg-white/10"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </header>

          {!teamMode && (
            <div className="flex shrink-0 gap-2 border-b border-[#0D332B]/10 bg-[#F6F7F4] px-4 py-2.5">
              <button
                type="button"
                onClick={requestHuman}
                disabled={sending || humanRequested}
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#0D332B]/20 bg-white px-3 text-[13px] font-semibold transition-colors hover:border-[#0D332B]/50 disabled:cursor-default disabled:opacity-60"
              >
                <UserRound size={14} aria-hidden="true" />
                {humanRequested ? "Conseiller prévenu" : "Parler à un conseiller"}
              </button>
              {!hasEmail && (
                <button
                  type="button"
                  onClick={() => setShowContact((v) => !v)}
                  aria-expanded={showContact}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[#0D332B]/20 bg-white px-3 text-[13px] font-semibold transition-colors hover:border-[#0D332B]/50"
                >
                  <Mail size={14} aria-hidden="true" />
                  Être recontacté
                </button>
              )}
            </div>
          )}

          {/* Messages */}
          <div
            ref={listRef}
            data-lenis-prevent
            className="custom-scrollbar flex-1 space-y-3 overflow-y-auto px-4 py-5"
            aria-live="polite"
          >
            <Bubble role="assistant" content={WELCOME} />

            {messages.length === 0 && (
              <div className="flex flex-col items-start gap-2 pt-1">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="rounded-full border border-[#0D332B]/18 bg-white px-3.5 py-2 text-left text-[13px] font-medium text-[#0D332B] transition-colors hover:border-[#0D332B]/45 hover:bg-[#E3FFC4]"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m) => (
              <Bubble key={m.id} role={m.role} content={m.content} pending={m.pending} />
            ))}

            {sending && !teamMode && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="flex"
                role="status"
              >
                <span className="sr-only">L&apos;assistant écrit…</span>
                <span className="rounded-[16px] rounded-bl-[6px] bg-[#F1F4F2] px-4 py-3">
                  <TypingDots />
                </span>
              </motion.div>
            )}

            {showContact && !hasEmail && (
              <form
                onSubmit={submitContact}
                className="rounded-[16px] border border-[#0D332B]/12 bg-white p-4"
              >
                <p className="text-[14px] font-semibold">Laissez votre email, nous vous répondons.</p>
                <label className="mt-3 block text-[12px] font-semibold" htmlFor="chat-name">
                  Nom (optionnel)
                </label>
                <input
                  id="chat-name"
                  name="name"
                  autoComplete="name"
                  maxLength={80}
                  className="mt-1 w-full rounded-[10px] border border-[#0D332B]/16 bg-[#F6F7F4] px-3 py-2 text-[14px] outline-none focus:border-[#0D332B] focus:bg-white"
                />
                <label className="mt-3 block text-[12px] font-semibold" htmlFor="chat-email">
                  Email professionnel *
                </label>
                <input
                  id="chat-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  maxLength={200}
                  className="mt-1 w-full rounded-[10px] border border-[#0D332B]/16 bg-[#F6F7F4] px-3 py-2 text-[14px] outline-none focus:border-[#0D332B] focus:bg-white"
                />
                <button
                  type="submit"
                  disabled={sending}
                  className="mt-3 inline-flex min-h-10 w-full items-center justify-center rounded-full bg-[#0D332B] px-4 text-[13px] font-semibold text-[#F7FAF8] hover:bg-[#1A4D43] disabled:opacity-60"
                >
                  Envoyer mon email
                </button>
              </form>
            )}
          </div>

          {/* Saisie */}
          <div className="shrink-0 border-t border-[#0D332B]/10 bg-white px-3 pb-3 pt-3">
            {error && (
              <p role="alert" className="mb-2 rounded-[10px] bg-[#FDECEA] px-3 py-2 text-[13px] text-[#8A1C12]">
                {error}
              </p>
            )}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send();
              }}
              className="flex items-end gap-2"
            >
              <label htmlFor="chat-input" className="sr-only">
                Votre message
              </label>
              <textarea
                id="chat-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    send();
                  }
                }}
                rows={1}
                maxLength={1500}
                placeholder="Écrivez votre message…"
                className="max-h-32 min-h-11 flex-1 resize-none rounded-[14px] border border-[#0D332B]/16 bg-[#F6F7F4] px-3.5 py-2.5 text-[15px] outline-none placeholder:text-[#4E605B]/80 focus:border-[#0D332B] focus:bg-white"
              />
              <button
                type="submit"
                disabled={sending || !input.trim()}
                aria-label="Envoyer le message"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#B0FF5B] text-[#0D332B] transition-colors hover:bg-[#C8FF8D] disabled:bg-[#E3E8E5] disabled:text-[#4E605B]"
              >
                <ArrowUp size={18} strokeWidth={2.5} aria-hidden="true" />
              </button>
            </form>
            <p className="mt-2 px-1 text-[11px] leading-snug text-[#4E605B]">
              Réponses générées par une IA (OpenAI), qui peut se tromper. Vos messages sont
              enregistrés pour que l&apos;équipe puisse vous répondre.{" "}
              <Link href="/mentions-legales" className="underline underline-offset-2">
                Mentions légales
              </Link>
            </p>
          </div>
        </motion.section>
      )}
      </AnimatePresence>
    </>
  );
}

const LABELS = { assistant: "Assistant IA", admin: "Conseiller Suzali" };

/* Trois points qui rebondissent l'un après l'autre. */
function TypingDots() {
  const reduce = useReducedMotion();
  return (
    <span className="flex items-center gap-1" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="h-2 w-2 rounded-full bg-[#0D332B]/45"
          animate={reduce ? { opacity: [0.4, 1, 0.4] } : { y: [0, -5, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut", delay: i * 0.15 }}
        />
      ))}
    </span>
  );
}

function Bubble({ role, content, pending }) {
  const reduce = useReducedMotion();
  const enter = {
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.97 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: { duration: 0.38, ease: EASE },
  };
  if (role === "system") {
    return (
      <motion.p
        {...enter}
        className="mx-auto max-w-[92%] rounded-[12px] bg-[#F6F7F4] px-3 py-2 text-center text-[13px] leading-snug text-[#4E605B]">
        {content}
      </motion.p>
    );
  }
  const mine = role === "visitor";
  return (
    <motion.div
      {...enter}
      style={{ transformOrigin: mine ? "bottom right" : "bottom left" }}
      className={`flex ${mine ? "justify-end" : "justify-start"}`}
    >
      <div className={`max-w-[86%] ${pending ? "opacity-60" : ""}`}>
        {!mine && (
          <p className="mb-1 px-1 text-[11px] font-semibold text-[#4E605B]">{LABELS[role] || ""}</p>
        )}
        <div
          className={`whitespace-pre-wrap break-words rounded-[16px] px-3.5 py-2.5 text-[14.5px] leading-relaxed ${
            mine
              ? "rounded-br-[6px] bg-[#0D332B] text-[#F7FAF8]"
              : role === "admin"
                ? "rounded-bl-[6px] bg-[#E3FFC4] text-[#0D332B]"
                : "rounded-bl-[6px] bg-[#F1F4F2] text-[#0D332B]"
          }`}
        >
          <RichText text={content} light={mine} />
        </div>
      </div>
    </motion.div>
  );
}

/* Rendu minimal et sûr : **gras**, liens internes (/offres) et https://… ; rien d'autre. */
const SITE_PATHS = "offres|services|contact|etudes-de-cas|equipe|actualites|carrieres|carriers|mentions-legales";
const TOKEN = new RegExp(
  `(\\*\\*[^*]+\\*\\*|https?:\\/\\/[^\\s)]+|(?<=^|[\\s(«"'])\\/(?:${SITE_PATHS})(?:[a-z0-9\\-/#]*)?)`,
  "gi",
);

function RichText({ text, light }) {
  const parts = String(text).split(TOKEN);
  const linkClass = `font-semibold underline underline-offset-2 ${light ? "text-[#B0FF5B]" : "text-[#0D332B]"}`;
  return parts.map((part, i) => {
    if (!part) return null;
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (/^https?:\/\//i.test(part)) {
      const clean = part.replace(/[.,;:!?]+$/, "");
      return (
        <Fragment key={i}>
          <a href={clean} target="_blank" rel="noopener noreferrer nofollow" className={linkClass}>
            {clean}
          </a>
          {part.slice(clean.length)}
        </Fragment>
      );
    }
    if (new RegExp(`^\\/(?:${SITE_PATHS})(?:[a-z0-9\\-/#]*)?$`, "i").test(part)) {
      const clean = part.replace(/[.,;:!?/]+$/, "") || part;
      return (
        <Fragment key={i}>
          <Link href={clean} className={linkClass}>
            {clean}
          </Link>
          {part.slice(clean.length)}
        </Fragment>
      );
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}
