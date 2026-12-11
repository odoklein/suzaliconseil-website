import { db } from "../../../../lib/db";
import { contentGeneratorSettings } from "../../../../db/schema";
import { getGeneratorStatus } from "../../../../lib/admin/queries";
import { MAX_AUTO_ARTICLES_PER_WEEK } from "../../../../lib/article-cadence";
import { isAiAssistConfigured } from "../../../../lib/admin/ai-assist";
import { textModel } from "../../../../lib/openai-text";
import { PageHeader, Panel, formatDate } from "../_components/ui";
import GeneratorStatusLine from "../_components/GeneratorStatusLine";
import GeneratorControls from "./GeneratorControls";

export const metadata = { title: "Générateur IA" };

export default async function GeneratorPage() {
  const [[settings], status] = await Promise.all([
    db.select().from(contentGeneratorSettings).limit(1),
    getGeneratorStatus(),
  ]);
  const s = settings || { tone: "expert", autoPublish: "true", lastRunAt: null };

  return (
    <>
      <PageHeader
        title="Générateur d'articles IA"
        description="Le générateur écrit des articles pratiques (« comment… », « modèle de… ») qui ne concurrencent aucune page service. Il passe automatiquement une fois par semaine au maximum."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="État">
          <GeneratorStatusLine status={status} detailed />
          <dl className="mt-4 grid gap-2 border-t border-slate-100 pt-4 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-slate-600">Dernier article généré</dt>
              <dd className="text-slate-900">{s.lastRunAt ? formatDate(s.lastRunAt, true) : "jamais"}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-600">Rythme</dt>
              <dd className="text-slate-900">{MAX_AUTO_ARTICLES_PER_WEEK} article par semaine au maximum (règle fixée dans le code)</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-600">Modèle (texte)</dt>
              <dd className="text-slate-900">OpenAI ({textModel()})</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-600">Garde-fou</dt>
              <dd className="text-right text-slate-900">article rejeté s&apos;il contient un chiffre non sourcé</dd>
            </div>
          </dl>
        </Panel>

        <GeneratorControls
          tone={s.tone}
          autoPublish={s.autoPublish === "true"}
          canGenerate={status.state === "ready"}
          aiConfigured={isAiAssistConfigured()}
        />
      </div>
    </>
  );
}
