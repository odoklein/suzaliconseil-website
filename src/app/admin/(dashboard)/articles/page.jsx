import Link from "next/link";
import { Plus, ExternalLink } from "lucide-react";
import { listArticles, getArticleCounts } from "../../../../lib/admin/queries";
import { checkSeoHealth } from "../../../../lib/admin/seo-health";
import { PageHeader, ButtonLink, Badge, PublishBadge, Pagination, EmptyState, Notice, inputCls, formatDate } from "../_components/ui";

export const metadata = { title: "Articles" };

const SEO_VIEW = {
  ok: { tone: "green", label: "SEO correct" },
  warn: { tone: "amber", label: "À améliorer" },
  error: { tone: "red", label: "À corriger" },
};

function pick(sp, key, allowed) {
  const value = typeof sp?.[key] === "string" ? sp[key] : "";
  return allowed ? (allowed.includes(value) ? value : "") : value.slice(0, 100);
}

function SeoCell({ post }) {
  const health = checkSeoHealth(post);
  const view = SEO_VIEW[health.level];
  return (
    <div className="space-y-1">
      <Badge tone={view.tone}>{view.label}</Badge>
      {health.issues[0] && (
        <p className="max-w-[16rem] text-xs leading-snug text-slate-600">
          {health.issues[0].text}
          {health.issues.length > 1 && ` (+${health.issues.length - 1})`}
        </p>
      )}
    </div>
  );
}

export default async function ArticlesPage({ searchParams }) {
  const sp = await searchParams;
  const filters = {
    statut: pick(sp, "statut", ["en-ligne", "brouillon"]),
    seo: pick(sp, "seo", ["a-corriger"]),
    source: pick(sp, "source", ["manual", "auto"]),
    theme: pick(sp, "theme", ["commercial", "digital"]),
    q: pick(sp, "q").trim(),
    du: pick(sp, "du"),
    au: pick(sp, "au"),
  };
  const page = Number(pick(sp, "page")) || 1;

  const [counts, list] = await Promise.all([
    getArticleCounts(),
    listArticles({
      status: filters.statut,
      seo: filters.seo,
      source: filters.source,
      topic: filters.theme,
      q: filters.q,
      from: filters.du,
      to: filters.au,
      page,
    }),
  ]);

  const tabs = [
    { key: "", label: "Tous", count: counts.total },
    { key: "en-ligne", label: "En ligne", count: counts.published },
    { key: "brouillon", label: "Brouillons", count: counts.drafts },
  ];
  const tabHref = (statut) => {
    const p = new URLSearchParams(Object.entries({ ...filters, statut, seo: "" }).filter(([, v]) => v));
    return p.toString() ? `/admin/articles?${p}` : "/admin/articles";
  };
  const hasExtraFilters = filters.source || filters.theme || filters.q || filters.du || filters.au;

  return (
    <>
      <PageHeader
        title="Articles"
        description="Tous les articles du blog. Cliquez sur un titre pour modifier son texte, son SEO et sa FAQ au même endroit."
        actions={
          <ButtonLink href="/admin/articles/nouveau">
            <Plus aria-hidden="true" className="h-4 w-4" />
            Nouvel article
          </ButtonLink>
        }
      />

      {sp?.ok === "supprime" && <Notice tone="success" className="mb-4">Le brouillon a été supprimé.</Notice>}

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <nav aria-label="Filtrer par statut" className="flex flex-wrap gap-1 rounded-lg bg-white p-1 ring-1 ring-slate-200">
          {tabs.map((tab) => {
            const active = filters.statut === tab.key && !filters.seo;
            return (
              <Link
                key={tab.key || "tous"}
                href={tabHref(tab.key)}
                aria-current={active ? "page" : undefined}
                className={`rounded-md px-3 py-1.5 text-sm font-semibold ${active ? "bg-[#0D332B] text-white" : "text-slate-700 hover:bg-slate-100"}`}
              >
                {tab.label} <span className="tabular-nums opacity-80">{tab.count}</span>
              </Link>
            );
          })}
          <Link
            href="/admin/articles?seo=a-corriger"
            aria-current={filters.seo ? "page" : undefined}
            className={`rounded-md px-3 py-1.5 text-sm font-semibold ${filters.seo ? "bg-[#0D332B] text-white" : "text-slate-700 hover:bg-slate-100"}`}
          >
            SEO à corriger <span className="tabular-nums opacity-80">{counts.seoToFix}</span>
          </Link>
        </nav>
      </div>

      <form method="get" action="/admin/articles" className="mb-4 rounded-xl border border-slate-200 bg-white p-4" role="search" aria-label="Rechercher des articles">
        {filters.statut && <input type="hidden" name="statut" value={filters.statut} />}
        {filters.seo && <input type="hidden" name="seo" value={filters.seo} />}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-[minmax(0,2fr)_repeat(4,minmax(0,1fr))_auto]">
          <div className="col-span-2 lg:col-span-1">
            <label htmlFor="f-q" className="mb-1 block text-xs font-semibold text-slate-700">Titre ou adresse</label>
            <input id="f-q" type="search" name="q" defaultValue={filters.q} placeholder="ex. cold emailing" className={inputCls} />
          </div>
          <div>
            <label htmlFor="f-source" className="mb-1 block text-xs font-semibold text-slate-700">Origine</label>
            <select id="f-source" name="source" defaultValue={filters.source} className={inputCls}>
              <option value="">Toutes</option>
              <option value="manual">Écrit à la main</option>
              <option value="auto">Générateur IA</option>
            </select>
          </div>
          <div>
            <label htmlFor="f-theme" className="mb-1 block text-xs font-semibold text-slate-700">Thème</label>
            <select id="f-theme" name="theme" defaultValue={filters.theme} className={inputCls}>
              <option value="">Tous</option>
              <option value="commercial">Commercial</option>
              <option value="digital">Digital</option>
            </select>
          </div>
          <div>
            <label htmlFor="f-du" className="mb-1 block text-xs font-semibold text-slate-700">Créé à partir du</label>
            <input id="f-du" type="date" name="du" defaultValue={filters.du} className={inputCls} />
          </div>
          <div>
            <label htmlFor="f-au" className="mb-1 block text-xs font-semibold text-slate-700">Jusqu&apos;au</label>
            <input id="f-au" type="date" name="au" defaultValue={filters.au} className={inputCls} />
          </div>
          <div className="col-span-2 flex items-end gap-2 lg:col-span-1">
            <button type="submit" className="rounded-lg bg-[#0D332B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1a4d43]">
              Filtrer
            </button>
            {hasExtraFilters && (
              <Link href={tabHref(filters.statut)} className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">
                Effacer
              </Link>
            )}
          </div>
        </div>
      </form>

      {list.rows.length === 0 ? (
        <EmptyState
          title="Aucun article ne correspond"
          action={hasExtraFilters || filters.statut || filters.seo ? <Link href="/admin/articles" className="text-sm font-semibold text-emerald-800 hover:underline">Voir tous les articles</Link> : null}
        >
          {filters.seo ? "Tous les articles ont un titre et une description SEO valides." : "Modifiez les filtres ou créez un nouvel article."}
        </EmptyState>
      ) : (
        <>
          {/* Ordinateur : tableau */}
          <div className="hidden overflow-hidden rounded-xl border border-slate-200 bg-white md:block">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Liste des articles</caption>
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                <tr>
                  <th scope="col" className="px-4 py-3">Article</th>
                  <th scope="col" className="px-4 py-3">Statut</th>
                  <th scope="col" className="px-4 py-3">SEO</th>
                  <th scope="col" className="px-4 py-3">Modifié le</th>
                  <th scope="col" className="px-4 py-3"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {list.rows.map((post) => (
                  <tr key={post.id} className="align-top hover:bg-slate-50/70">
                    <td className="max-w-md px-4 py-3">
                      <Link href={`/admin/articles/${post.id}`} className="font-semibold text-slate-950 hover:underline">
                        {post.title}
                      </Link>
                      <p className="mt-0.5 truncate text-xs text-slate-600">
                        {post.topic === "digital" ? "Digital" : "Commercial"} · {post.source === "auto" ? "Générateur IA" : "Écrit à la main"} · /actualites/{post.slug}
                      </p>
                    </td>
                    <td className="px-4 py-3"><PublishBadge published={Boolean(post.publishedAt)} /></td>
                    <td className="px-4 py-3"><SeoCell post={post} /></td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-700">{formatDate(post.updatedAt || post.createdAt)}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="flex justify-end gap-1">
                        <Link href={`/admin/articles/${post.id}`} className="rounded-md px-2.5 py-1.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-50">
                          Modifier<span className="sr-only"> « {post.title} »</span>
                        </Link>
                        {post.publishedAt && (
                          <a
                            href={`/actualites/${post.slug}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-md p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                          >
                            <ExternalLink aria-hidden="true" className="h-4 w-4" />
                            <span className="sr-only">Voir « {post.title} » en ligne (nouvel onglet)</span>
                          </a>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile : cartes */}
          <ul className="space-y-3 md:hidden">
            {list.rows.map((post) => (
              <li key={post.id} className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="mb-2 flex flex-wrap gap-1.5">
                  <PublishBadge published={Boolean(post.publishedAt)} />
                  <Badge>{post.topic === "digital" ? "Digital" : "Commercial"}</Badge>
                </div>
                <Link href={`/admin/articles/${post.id}`} className="font-semibold text-slate-950 hover:underline">
                  {post.title}
                </Link>
                <p className="mt-1 text-xs text-slate-600">Modifié le {formatDate(post.updatedAt || post.createdAt)}</p>
                <div className="mt-3"><SeoCell post={post} /></div>
              </li>
            ))}
          </ul>

          <Pagination
            basePath="/admin/articles"
            params={filters}
            page={list.page}
            pageCount={list.pageCount}
            total={list.total}
            noun={list.total > 1 ? "articles" : "article"}
          />
        </>
      )}
    </>
  );
}
