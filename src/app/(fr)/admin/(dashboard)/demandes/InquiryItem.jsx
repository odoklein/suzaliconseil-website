"use client";

import { useActionState, useId, useState, useTransition } from "react";
import { Mail, Phone, Sparkles, Copy } from "lucide-react";
import { updateInquiryStatus, draftReplyAction } from "../actions";
import { Badge, INQUIRY_STATUS, formatDate } from "../_components/ui";

/** Une demande : coordonnées, message complet, statut et brouillon de réponse par IA. */
export default function InquiryItem({ item, aiEnabled }) {
  const id = useId();
  const [statusState, statusAction, statusPending] = useActionState(updateInquiryStatus, null);
  const [status, setStatus] = useState(item.status);
  const [draft, setDraft] = useState(null);
  const [drafting, startDraft] = useTransition();
  const [copied, setCopied] = useState(false);

  const askDraft = () =>
    startDraft(async () => {
      setDraft(null);
      setCopied(false);
      setDraft(await draftReplyAction({ type: item.type, id: item.id }));
    });

  const copy = async () => {
    if (!draft?.ok) return;
    try {
      await navigator.clipboard.writeText(`${draft.subject}\n\n${draft.body}`);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const mailto = draft?.ok
    ? `mailto:${item.email}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`
    : `mailto:${item.email}`;
  const view = INQUIRY_STATUS[status] || INQUIRY_STATUS.new;
  const long = (item.message || "").length > 220;

  return (
    <li className="rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge tone={item.type === "lead" ? "ink" : "sky"}>{item.type === "lead" ? "Demande d'offre" : "Message de contact"}</Badge>
            <Badge tone={view.tone}>{view.label}</Badge>
            <span className="text-xs text-slate-600">Reçue le {formatDate(item.createdAt, true)}</span>
          </div>
          <h2 className="text-base font-semibold text-slate-950">
            {item.fullName}
            {item.companyName && <span className="font-normal text-slate-700"> · {item.companyName}</span>}
          </h2>
          <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
            <a href={`mailto:${item.email}`} className="inline-flex items-center gap-1 font-medium text-emerald-800 hover:underline">
              <Mail aria-hidden="true" className="h-3.5 w-3.5" />
              {item.email}
            </a>
            {item.phone && (
              <a href={`tel:${item.phone.replace(/\s+/g, "")}`} className="inline-flex items-center gap-1 font-medium text-emerald-800 hover:underline">
                <Phone aria-hidden="true" className="h-3.5 w-3.5" />
                {item.phone}
              </a>
            )}
          </p>
          {(item.offer || item.subject) && (
            <p className="text-sm text-slate-800">
              <span className="font-semibold">{item.type === "lead" ? "Offre : " : "Sujet : "}</span>
              {item.offer || item.subject}
            </p>
          )}
        </div>

        <form action={statusAction} className="shrink-0">
          <input type="hidden" name="type" value={item.type} />
          <input type="hidden" name="id" value={item.id} />
          <label htmlFor={`${id}-status`} className="mb-1 block text-xs font-semibold text-slate-700">
            Statut
          </label>
          <select
            id={`${id}-status`}
            name="status"
            value={status}
            disabled={statusPending}
            onChange={(e) => {
              setStatus(e.target.value);
              e.target.form.requestSubmit();
            }}
            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-900 disabled:opacity-60"
          >
            {Object.entries(INQUIRY_STATUS).map(([value, s]) => (
              <option key={value} value={value}>
                {s.label}
              </option>
            ))}
          </select>
          <p role="status" className="mt-1 h-4 text-xs text-slate-600">
            {statusPending ? "Enregistrement…" : statusState?.ok ? "Enregistré" : statusState?.error || ""}
          </p>
        </form>
      </div>

      {item.message &&
        (long ? (
          <details className="mt-3 group">
            <summary className="cursor-pointer list-none text-sm text-slate-800">
              <span className="line-clamp-2 group-open:hidden">{item.message}</span>
              <span className="mt-1 inline-block text-xs font-semibold text-emerald-800 group-open:hidden">Lire le message complet</span>
              <span className="hidden text-xs font-semibold text-emerald-800 group-open:inline">Réduire le message</span>
            </summary>
            <p className="mt-2 whitespace-pre-line border-l-2 border-emerald-200 pl-3 text-sm leading-relaxed text-slate-800">{item.message}</p>
          </details>
        ) : (
          <p className="mt-3 whitespace-pre-line border-l-2 border-emerald-200 pl-3 text-sm leading-relaxed text-slate-800">{item.message}</p>
        ))}

      <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-100 pt-3">
        <a href={`mailto:${item.email}`} className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-900 hover:bg-slate-50">
          Répondre par email
        </a>
        {aiEnabled && (
          <button
            type="button"
            onClick={askDraft}
            disabled={drafting}
            aria-expanded={Boolean(draft)}
            aria-controls={`${id}-draft`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 disabled:opacity-50"
          >
            <Sparkles aria-hidden="true" className="h-4 w-4 text-emerald-700" />
            {drafting ? "Rédaction…" : draft ? "Proposer une autre réponse" : "Résumer et proposer une réponse"}
          </button>
        )}
      </div>

      <div id={`${id}-draft`} aria-live="polite">
        {draft && !draft.ok && <p className="mt-3 text-sm font-semibold text-red-700">{draft.error}</p>}
        {draft?.ok && (
          <div className="mt-3 space-y-2 rounded-lg bg-slate-50 p-3 text-sm">
            <p>
              <span className="font-semibold text-slate-900">Résumé : </span>
              <span className="text-slate-800">{draft.summary}</span>
            </p>
            {draft.warning && <p className="font-semibold text-amber-900">{draft.warning}</p>}
            <div className="rounded-md border border-slate-200 bg-white p-3">
              <p className="font-semibold text-slate-900">Objet : {draft.subject}</p>
              <p className="mt-2 whitespace-pre-line text-slate-800">{draft.body}</p>
            </div>
            <p className="text-xs text-slate-600">Brouillon proposé par l&apos;IA : relisez-le et adaptez-le avant d&apos;envoyer. Rien n&apos;est envoyé automatiquement.</p>
            <div className="flex flex-wrap gap-2">
              <a href={mailto} className="rounded-lg bg-[#0D332B] px-3 py-1.5 text-sm font-semibold text-white hover:bg-[#1a4d43]">
                Ouvrir dans ma messagerie
              </a>
              <button type="button" onClick={copy} className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-900 hover:bg-white">
                <Copy aria-hidden="true" className="h-4 w-4" />
                {copied ? "Copié" : "Copier le texte"}
              </button>
            </div>
          </div>
        )}
      </div>
    </li>
  );
}
