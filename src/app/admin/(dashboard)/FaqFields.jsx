"use client";

import { useId } from "react";
import { MAX_FAQ_ITEMS, MAX_FAQ_QUESTION, MAX_FAQ_ANSWER } from "../../../lib/post-faq.js";
import { inputCls } from "./_components/ui";

/**
 * FAQ d'un article : lignes question / réponse, contrôlées par l'éditeur (ce qui
 * permet d'y ajouter les propositions de l'aide IA). Les champs répétés
 * faqQuestion / faqAnswer sont lus côté serveur par parseFaqFromForm().
 * Les lignes entièrement vides sont ignorées à l'enregistrement.
 *
 * rows : [{ key, question, answer }] · onChange(rows)
 */
export default function FaqFields({ rows, onChange, error }) {
  const baseId = useId();

  const update = (key, field, value) => onChange(rows.map((row) => (row.key === key ? { ...row, [field]: value } : row)));
  const remove = (key) => onChange(rows.filter((row) => row.key !== key));
  const add = () => {
    if (rows.length >= MAX_FAQ_ITEMS) return;
    onChange([...rows, { key: `${Date.now()}-${rows.length}`, question: "", answer: "" }]);
  };
  const move = (index, delta) => {
    const target = index + delta;
    if (target < 0 || target >= rows.length) return;
    const next = [...rows];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  const filled = rows.filter((r) => r.question.trim() && r.answer.trim()).length;

  return (
    <fieldset className="space-y-3" aria-describedby={`${baseId}-help${error ? ` ${baseId}-error` : ""}`}>
      <legend className="text-base font-semibold text-slate-950">
        FAQ <span className="text-sm font-normal text-slate-600">({filled} question{filled > 1 ? "s" : ""}, optionnel)</span>
      </legend>
      <p id={`${baseId}-help`} className="text-sm text-slate-600">
        Affichée sous l&apos;article et transmise à Google (balisage FAQPage). Visez 4 à 5 questions, des réponses de 2 à 3 phrases, en texte brut.
      </p>
      {error && (
        <p id={`${baseId}-error`} role="alert" className="text-sm font-semibold text-red-700">
          {error}
        </p>
      )}

      {rows.map((row, index) => {
        const qId = `${baseId}-q-${row.key}`;
        const aId = `${baseId}-a-${row.key}`;
        return (
          <div key={row.key} className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor={qId} className="text-sm font-semibold text-slate-800">
                Question {index + 1}
              </label>
              <div className="flex gap-1">
                <button
                  type="button"
                  onClick={() => move(index, -1)}
                  disabled={index === 0}
                  className="rounded px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-white disabled:opacity-40"
                >
                  Monter<span className="sr-only"> la question {index + 1}</span>
                </button>
                <button
                  type="button"
                  onClick={() => move(index, 1)}
                  disabled={index === rows.length - 1}
                  className="rounded px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-white disabled:opacity-40"
                >
                  Descendre<span className="sr-only"> la question {index + 1}</span>
                </button>
                <button
                  type="button"
                  onClick={() => remove(row.key)}
                  className="rounded px-2 py-1 text-xs font-semibold text-red-700 hover:bg-red-50"
                >
                  Retirer<span className="sr-only"> la question {index + 1}</span>
                </button>
              </div>
            </div>
            <input
              id={qId}
              type="text"
              name="faqQuestion"
              maxLength={MAX_FAQ_QUESTION}
              value={row.question}
              onChange={(e) => update(row.key, "question", e.target.value)}
              className={inputCls}
              placeholder="Comment Suzali Conseil mesure-t-elle les rendez-vous qualifiés ?"
            />
            <label htmlFor={aId} className="sr-only">
              Réponse {index + 1}
            </label>
            <textarea
              id={aId}
              name="faqAnswer"
              rows={3}
              maxLength={MAX_FAQ_ANSWER}
              value={row.answer}
              onChange={(e) => update(row.key, "answer", e.target.value)}
              className={`${inputCls} resize-y`}
              placeholder="Réponse courte et concrète."
            />
          </div>
        );
      })}

      <button
        type="button"
        onClick={add}
        disabled={rows.length >= MAX_FAQ_ITEMS}
        className="rounded-lg border border-dashed border-slate-400 px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50"
      >
        + Ajouter une question ({rows.length}/{MAX_FAQ_ITEMS})
      </button>
    </fieldset>
  );
}

/** Transforme une FAQ stockée en lignes de l'éditeur. */
export function faqToRows(faq) {
  const items = Array.isArray(faq) ? faq.filter((f) => f && f.question && f.answer) : [];
  return items.map((f, i) => ({ key: `init-${i}`, question: f.question, answer: f.answer }));
}
