import Link from "next/link";
import { listInquiries, getInquiryCounts } from "../../../../lib/admin/queries";
import { isAiAssistConfigured } from "../../../../lib/admin/ai-assist";
import { PageHeader, Pagination, EmptyState, inputCls } from "../_components/ui";
import InquiryItem from "./InquiryItem";

export const metadata = { title: "Demandes" };

function pick(sp, key, allowed) {
  const value = typeof sp?.[key] === "string" ? sp[key] : "";
  return allowed ? (allowed.includes(value) ? value : "") : value.slice(0, 100);
}

export default async function InquiriesPage({ searchParams }) {
  const sp = await searchParams;
  const filters = {
    statut: pick(sp, "statut", ["new", "contacted", "closed"]),
    type: pick(sp, "type", ["lead", "contact"]),
    q: pick(sp, "q").trim(),
  };
  const page = Number(pick(sp, "page")) || 1;

  const [counts, list] = await Promise.all([
    getInquiryCounts(),
    listInquiries({ status: filters.statut, type: filters.type, q: filters.q, page }),
  ]);
  const aiEnabled = isAiAssistConfigured();

  const tabs = [
    { key: "", label: "Toutes", count: counts.total },
    { key: "new", label: "À traiter", count: counts.new },
    { key: "contacted", label: "En cours", count: counts.contacted },
    { key: "closed", label: "Clôturées", count: counts.closed },
  ];
  const href = (patch) => {
    const p = new URLSearchParams(Object.entries({ ...filters, ...patch }).filter(([, v]) => v));
    return p.toString() ? `/admin/demandes?${p}` : "/admin/demandes";
  };

  return (
    <>
      <PageHeader
        title="Demandes"
        description="Demandes d'offre et messages du formulaire de contact, réunis dans une seule boîte. Changez le statut au fur et à mesure du traitement."
      />

      <nav aria-label="Filtrer par statut" className="mb-4 flex flex-wrap gap-1 rounded-lg bg-white p-1 ring-1 ring-slate-200 sm:w-fit">
        {tabs.map((tab) => {
          const active = filters.statut === tab.key;
          return (
            <Link
              key={tab.key || "toutes"}
              href={href({ statut: tab.key })}
              aria-current={active ? "page" : undefined}
              className={`rounded-md px-3 py-1.5 text-sm font-semibold ${active ? "bg-[#0D332B] text-white" : "text-slate-700 hover:bg-slate-100"}`}
            >
              {tab.label} <span className="tabular-nums opacity-80">{tab.count}</span>
            </Link>
          );
        })}
      </nav>

      <form method="get" action="/admin/demandes" role="search" aria-label="Rechercher une demande" className="mb-4 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-end">
        {filters.statut && <input type="hidden" name="statut" value={filters.statut} />}
        <div className="flex-1">
          <label htmlFor="d-q" className="mb-1 block text-xs font-semibold text-slate-700">Nom, email, société ou message</label>
          <input id="d-q" type="search" name="q" defaultValue={filters.q} className={inputCls} />
        </div>
        <div>
          <label htmlFor="d-type" className="mb-1 block text-xs font-semibold text-slate-700">Type</label>
          <select id="d-type" name="type" defaultValue={filters.type} className={inputCls}>
            <option value="">Tous</option>
            <option value="lead">Demandes d&apos;offre</option>
            <option value="contact">Messages de contact</option>
          </select>
        </div>
        <div className="flex gap-2">
          <button type="submit" className="rounded-lg bg-[#0D332B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1a4d43]">
            Rechercher
          </button>
          {(filters.q || filters.type) && (
            <Link href={href({ q: "", type: "" })} className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">
              Effacer
            </Link>
          )}
        </div>
      </form>

      {list.rows.length === 0 ? (
        <EmptyState title={filters.statut === "new" && !filters.q ? "Aucune demande à traiter" : "Aucune demande ne correspond"}>
          {filters.statut === "new" && !filters.q ? "Toutes les demandes ont reçu une première réponse." : "Modifiez la recherche ou le filtre."}
        </EmptyState>
      ) : (
        <>
          <ul className="space-y-3">
            {list.rows.map((item) => (
              <InquiryItem key={`${item.type}-${item.id}`} item={{ ...item, createdAt: new Date(item.createdAt).toISOString() }} aiEnabled={aiEnabled} />
            ))}
          </ul>
          <Pagination
            basePath="/admin/demandes"
            params={filters}
            page={list.page}
            pageCount={list.pageCount}
            total={list.total}
            noun={list.total > 1 ? "demandes" : "demande"}
          />
        </>
      )}
    </>
  );
}
