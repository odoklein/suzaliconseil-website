"use client";

import { useActionState, useState, useTransition } from "react";
import Link from "next/link";
import { updateGeneratorSettings, generateNow } from "../actions";
import { Panel, Notice, inputCls, labelCls } from "../_components/ui";
import ConfirmDialog from "../_components/ConfirmDialog";

export default function GeneratorControls({ tone, autoPublish, canGenerate, aiConfigured }) {
  const [settingsState, settingsAction, savingSettings] = useActionState(updateGeneratorSettings, null);
  const [result, setResult] = useState(null);
  const [generating, startGenerate] = useTransition();
  const [confirmOpen, setConfirmOpen] = useState(false);

  const run = () =>
    startGenerate(async () => {
      setResult(null);
      setResult(await generateNow());
    });

  return (
    <div className="space-y-6">
      <Panel title="Réglages">
        <form action={settingsAction} className="space-y-4">
          <div>
            <label htmlFor="gen-tone" className={labelCls}>Ton des articles</label>
            <select id="gen-tone" name="tone" defaultValue={tone} className={inputCls}>
              <option value="expert">Expert</option>
              <option value="accessible">Accessible</option>
              <option value="professional">Professionnel</option>
            </select>
          </div>
          <label className="flex items-start gap-2 text-sm text-slate-800">
            <input type="checkbox" name="autoPublish" value="true" defaultChecked={autoPublish} className="mt-0.5 h-4 w-4 rounded border-slate-400" />
            <span>
              Publier directement les articles générés
              <span className="block text-xs text-slate-600">Décoché : l&apos;article arrive en brouillon, à relire avant publication (conseillé).</span>
            </span>
          </label>
          <div className="flex items-center gap-3">
            <button type="submit" disabled={savingSettings} className="rounded-lg bg-[#0D332B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1a4d43] disabled:opacity-50">
              {savingSettings ? "Enregistrement…" : "Enregistrer les réglages"}
            </button>
            {settingsState && (
              <p role="status" className={`text-sm font-semibold ${settingsState.ok ? "text-emerald-800" : "text-red-700"}`}>
                {settingsState.ok ? settingsState.message : settingsState.error}
              </p>
            )}
          </div>
        </form>
      </Panel>

      <Panel title="Générer maintenant">
        <p className="text-sm text-slate-700">
          Lance tout de suite la génération prévue, avec les mêmes contrôles que le passage automatique : si un article a déjà été généré cette semaine, rien n&apos;est fait.
        </p>
        {!aiConfigured && <Notice tone="warning" className="mt-3">La clé OpenAI (OPENAI_API_KEY) n&apos;est pas configurée sur ce serveur.</Notice>}
        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          disabled={!canGenerate || generating || !aiConfigured}
          className="mt-4 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {generating ? "Génération en cours (environ 1 minute)…" : "Générer un article"}
        </button>
        {!canGenerate && !generating && <p className="mt-2 text-xs text-slate-600">Indisponible pour l&apos;instant : voir l&apos;état ci-contre.</p>}
        <div aria-live="polite" className="mt-3">
          {result && (
            <Notice tone={result.ok ? "success" : "error"}>
              {result.ok ? result.message : result.error}
              {result.ok && result.postId && (
                <>
                  {" "}
                  <Link href={`/admin/articles/${result.postId}`} className="font-semibold underline">
                    Relire l&apos;article
                  </Link>
                </>
              )}
            </Notice>
          )}
        </div>
      </Panel>

      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title="Générer un article maintenant ?"
        confirmLabel="Générer"
        tone="warning"
        onConfirm={run}
      >
        Le générateur va écrire un article sur le prochain sujet prévu.
        {autoPublish ? " Il sera publié directement (réglage actuel)." : " Il arrivera en brouillon."} Le prochain passage automatique sera repoussé d&apos;une semaine.
      </ConfirmDialog>
    </div>
  );
}
