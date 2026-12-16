import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { ExternalLink, FileText } from "lucide-react";
import { PageHeader, Panel } from "../_components/ui";

export const metadata = { title: "Ressources" };

const DIR = path.join(process.cwd(), "private-pages");

/** Pages internes (plans, checklists) déposées dans /private-pages, servies par /admin/plans/<slug>. */
async function listPrivatePages() {
  let files = [];
  try {
    files = (await readdir(DIR)).filter((f) => /^[a-z0-9-]{1,80}\.html$/.test(f));
  } catch {
    return [];
  }
  const pages = await Promise.all(
    files.map(async (file) => {
      const html = await readFile(path.join(DIR, file), "utf8").catch(() => "");
      const title = html.match(/<title>([^<]*)<\/title>/i)?.[1]?.trim();
      const slug = file.replace(/\.html$/, "");
      return { slug, title: title || slug };
    }),
  );
  return pages.sort((a, b) => a.title.localeCompare(b.title, "fr"));
}

const EXTERNAL = [
  { href: "https://search.google.com/search-console", label: "Google Search Console", text: "Indexation, positions et clics du site." },
  { href: "https://claude.ai/artifact/YVRtB12Cen8LGvRj5KLjvd", label: "Plan contenu de l'équipe marketing", text: "Tâches, articles en cours et statuts." },
  { href: "/actualites", label: "Blog en ligne", text: "La liste des actualités telle que les visiteurs la voient." },
];

export default async function ResourcesPage() {
  const pages = await listPrivatePages();
  return (
    <>
      <PageHeader title="Ressources" description="Plans de travail internes et liens utiles de l'équipe." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title="Plans internes" description="Visibles uniquement une fois connecté à l'admin.">
          {pages.length === 0 ? (
            <p className="text-sm text-slate-600">Aucun plan pour l&apos;instant.</p>
          ) : (
            <ul className="-my-2 divide-y divide-slate-100">
              {pages.map((p) => (
                <li key={p.slug}>
                  <a href={`/admin/plans/${p.slug}`} className="flex items-center gap-3 py-3 text-sm font-semibold text-slate-900 hover:underline">
                    <FileText aria-hidden="true" className="h-4 w-4 shrink-0 text-emerald-700" />
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </Panel>
        <Panel title="Liens utiles">
          <ul className="-my-2 divide-y divide-slate-100">
            {EXTERNAL.map((l) => (
              <li key={l.href} className="py-3">
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:underline">
                  {l.label}
                  <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                  <span className="sr-only">(nouvel onglet)</span>
                </a>
                <p className="text-sm text-slate-600">{l.text}</p>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
