import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import {
  getArticleCounts,
  getInquiryCounts,
  getChatAttentionCount,
  getGeneratorStatus,
  listInquiries,
  listArticles,
} from "../../../lib/admin/queries";
import { PageHeader, Panel, StatTile, ButtonLink, Badge, PublishBadge, INQUIRY_STATUS, formatDate, EmptyState } from "./_components/ui";
import GeneratorStatusLine from "./_components/GeneratorStatusLine";

export const metadata = { title: "Accueil" };

function TodoItem({ href, count, label, done }) {
  return (
    <li>
      <Link
        href={href}
        className="flex items-center justify-between gap-3 rounded-lg px-3 py-3 hover:bg-slate-50"
      >
        <span className="flex items-center gap-3">
          <span
            className={`grid h-8 min-w-8 place-items-center rounded-full px-2 text-sm font-semibold tabular-nums ${
              count > 0 ? "bg-amber-100 text-amber-900" : "bg-emerald-50 text-emerald-800"
            }`}
          >
            {count}
          </span>
          <span className="text-sm font-medium text-slate-900">{count > 0 ? label : done}</span>
        </span>
        <ArrowRight aria-hidden="true" className="h-4 w-4 text-slate-500" />
      </Link>
    </li>
  );
}

export default async function AdminHomePage() {
  const [articles, inquiries, chat, generator, latestInquiries, latestArticles] = await Promise.all([
    getArticleCounts(),
    getInquiryCounts(),
    getChatAttentionCount(),
    getGeneratorStatus(),
    listInquiries({ limit: 5 }),
    listArticles({ page: 1 }),
  ]);

  const today = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", timeZone: "Europe/Paris" }).format(new Date());

  return (
    <>
      <PageHeader
        title="Bonjour"
        description={`Nous sommes le ${today}. Voici ce qui attend l'équipe.`}
        actions={
          <ButtonLink href="/admin/articles/nouveau">
            <Plus aria-hidden="true" className="h-4 w-4" />
            Nouvel article
          </ButtonLink>
        }
      />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <Panel title="À faire">
          <ul className="-mx-3 -my-2 divide-y divide-slate-100">
            <TodoItem href="/admin/demandes?statut=new" count={inquiries.new} label="demandes à traiter" done="Aucune demande en attente" />
            {chat !== null && (
              <TodoItem href="/admin/chat" count={chat} label="conversations attendent une réponse" done="Aucune conversation en attente" />
            )}
            <TodoItem href="/admin/articles?statut=brouillon" count={articles.drafts} label="brouillons à relire ou publier" done="Aucun brouillon" />
            <TodoItem href="/admin/articles?seo=a-corriger" count={articles.seoToFix} label="articles avec un titre ou une description SEO à corriger" done="SEO des articles en ordre" />
          </ul>
        </Panel>

        <Panel title="Générateur d'articles" actions={<Link href="/admin/generateur" className="text-sm font-semibold text-emerald-800 hover:underline">Détails</Link>}>
          <GeneratorStatusLine status={generator} />
        </Panel>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatTile label="Articles en ligne" value={articles.published} href="/admin/articles?statut=en-ligne" />
        <StatTile label="Brouillons" value={articles.drafts} href="/admin/articles?statut=brouillon" />
        <StatTile label="Demandes ce mois-ci" value={inquiries.thisMonth} href="/admin/demandes" />
        <StatTile label="Demandes à traiter" value={inquiries.new} href="/admin/demandes?statut=new" tone="alert" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Panel
          title="Dernières demandes"
          actions={<Link href="/admin/demandes" className="text-sm font-semibold text-emerald-800 hover:underline">Tout voir</Link>}
        >
          {latestInquiries.rows.length === 0 ? (
            <EmptyState title="Aucune demande pour l'instant" />
          ) : (
            <ul className="-my-2 divide-y divide-slate-100">
              {latestInquiries.rows.map((item) => (
                <li key={`${item.type}-${item.id}`} className="flex items-start justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {item.fullName}
                      {item.companyName && <span className="font-normal text-slate-600"> · {item.companyName}</span>}
                    </p>
                    <p className="truncate text-sm text-slate-600">
                      {item.type === "lead" ? `Offre : ${item.offer || "non précisée"}` : item.subject || item.message}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-col items-end gap-1">
                    <Badge tone={INQUIRY_STATUS[item.status].tone}>{INQUIRY_STATUS[item.status].label}</Badge>
                    <span className="text-xs text-slate-600">{formatDate(item.createdAt)}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel
          title="Derniers articles modifiés"
          actions={<Link href="/admin/articles" className="text-sm font-semibold text-emerald-800 hover:underline">Tout voir</Link>}
        >
          {latestArticles.rows.length === 0 ? (
            <EmptyState title="Aucun article" />
          ) : (
            <ul className="-my-2 divide-y divide-slate-100">
              {latestArticles.rows.slice(0, 5).map((post) => (
                <li key={post.id} className="flex items-center justify-between gap-3 py-2.5">
                  <Link href={`/admin/articles/${post.id}`} className="min-w-0 truncate text-sm font-semibold text-slate-900 hover:underline">
                    {post.title}
                  </Link>
                  <PublishBadge published={Boolean(post.publishedAt)} />
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </>
  );
}
