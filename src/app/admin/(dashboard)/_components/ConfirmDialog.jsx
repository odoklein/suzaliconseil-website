"use client";

import { useActionState, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { deleteDraft } from "../actions";

/**
 * Fenêtre de confirmation accessible (élément <dialog> natif : focus piégé, Échap ferme,
 * le focus revient au bouton d'origine). Remplace les confirm() du navigateur.
 *
 * Trois usages :
 *   - onConfirm : simple rappel (ex. lancer une génération) ;
 *   - submitIntent + formId : le bouton de confirmation envoie le formulaire principal
 *     avec intent=<submitIntent> (ex. retirer un article du site) ;
 *   - deleteDraft=<postId> : la fenêtre contient son propre formulaire de suppression.
 * Rendue dans <body> (portail) pour ne jamais imbriquer deux formulaires.
 */
const noopSubscribe = () => () => {};

export default function ConfirmDialog({
  open: controlledOpen,
  onClose,
  trigger,
  triggerClassName,
  title,
  children,
  confirmLabel,
  tone = "warning",
  submitIntent,
  formId,
  deleteDraft: deletePostId,
  onConfirm,
}) {
  const [selfOpen, setSelfOpen] = useState(false);
  const open = controlledOpen ?? selfOpen;
  const close = () => (onClose ? onClose() : setSelfOpen(false));
  const ref = useRef(null);
  const titleId = useId();
  // Vrai uniquement dans le navigateur (le portail a besoin de document.body).
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false);
  const [deleteState, deleteAction, deleting] = useActionState(deleteDraft, null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open, mounted]);

  const confirmCls =
    tone === "danger"
      ? "bg-red-700 text-white hover:bg-red-800"
      : "bg-amber-600 text-white hover:bg-amber-700";

  const dialog = (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onClose={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
      className="admin-ui m-auto w-[min(32rem,calc(100vw-2rem))] rounded-xl p-0 shadow-2xl backdrop:bg-black/40"
    >
      <div className="p-6">
        <h2 id={titleId} className="text-lg font-semibold text-slate-950">
          {title}
        </h2>
        <div className="mt-2 text-sm leading-relaxed text-slate-700">{children}</div>
        {deleteState && !deleteState.ok && (
          <p role="alert" className="mt-3 text-sm font-semibold text-red-700">
            {deleteState.error}
          </p>
        )}
        <div className="mt-6 flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={close}
            autoFocus
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50"
          >
            Annuler
          </button>
          {onConfirm ? (
            <button
              type="button"
              onClick={() => {
                close();
                onConfirm();
              }}
              className={`rounded-lg px-4 py-2 text-sm font-semibold ${confirmCls}`}
            >
              {confirmLabel}
            </button>
          ) : submitIntent ? (
            <button
              type="submit"
              form={formId}
              name="intent"
              value={submitIntent}
              onClick={() => setTimeout(close, 0)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold ${confirmCls}`}
            >
              {confirmLabel}
            </button>
          ) : (
            <form action={deleteAction}>
              <input type="hidden" name="postId" value={deletePostId || ""} />
              <button type="submit" disabled={deleting} className={`rounded-lg px-4 py-2 text-sm font-semibold disabled:opacity-50 ${confirmCls}`}>
                {deleting ? "Suppression…" : confirmLabel}
              </button>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );

  return (
    <>
      {trigger && (
        <button type="button" onClick={() => setSelfOpen(true)} className={triggerClassName}>
          {trigger}
        </button>
      )}
      {mounted && createPortal(dialog, document.body)}
    </>
  );
}
