import { Badge, formatDate } from "./ui";

/** Résumé de l'état du générateur automatique (résultat de getGeneratorStatus). */
export default function GeneratorStatusLine({ status, detailed = false }) {
  const { state, detail } = status;
  const view = {
    ready: { tone: "green", label: "Prêt", text: "Un article peut être généré maintenant." },
    waiting: {
      tone: "sky",
      label: "En attente",
      text: detail.nextAllowedAt
        ? `Prochain article possible le ${formatDate(detail.nextAllowedAt, true)} (1 article par semaine au maximum).`
        : detail.reason,
    },
    paused: {
      tone: "amber",
      label: "En pause",
      text: "La table des essais de génération n'existe pas encore : la génération reste bloquée par sécurité. Le propriétaire doit exécuter docs/article-attempts-table.sql dans la console Neon.",
    },
    empty: { tone: "amber", label: "Plus de sujets", text: detail.reason || "Tous les mots-clés prévus ont déjà un article." },
    error: { tone: "red", label: "Erreur", text: `Impossible de lire l'état du générateur : ${detail.error}` },
  }[state];

  return (
    <div className="space-y-3">
      <div className="flex items-start gap-3">
        <Badge tone={view.tone}>{view.label}</Badge>
        <p className="text-sm text-slate-700">{view.text}</p>
      </div>
      {state === "ready" && detail.target && (
        <p className="text-sm text-slate-700">
          Prochain sujet : <strong className="font-semibold text-slate-900">« {detail.target.keyword} »</strong>
          {detailed && detail.target.service && (
            <>
              {" "}· lien vers <code className="rounded bg-slate-100 px-1 py-0.5 text-xs">{detail.target.service}</code>
            </>
          )}
        </p>
      )}
      {detailed && typeof detail.attemptsLeft === "number" && (
        <p className="text-sm text-slate-700">Essais restants sur 24 h : {detail.attemptsLeft} sur 3 (les rejets comptent).</p>
      )}
    </div>
  );
}
