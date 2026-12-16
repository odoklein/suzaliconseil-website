import Link from "next/link";
import ArticleEditor from "../ArticleEditor";

export const metadata = { title: "Nouvel article" };

export default function NewArticlePage() {
  return (
    <>
      <nav aria-label="Fil d'Ariane" className="mb-2 text-sm">
        <Link href="/admin/articles" className="font-semibold text-emerald-800 hover:underline">Articles</Link>
        <span aria-hidden="true" className="mx-1.5 text-slate-500">/</span>
        <span className="text-slate-700">Nouvel article</span>
      </nav>
      <h1 className="mb-2 text-2xl font-semibold tracking-tight text-slate-950">Nouvel article</h1>
      <p className="mb-6 max-w-2xl text-sm text-slate-600">
        Collez le texte depuis Google Docs : la mise en forme est convertie automatiquement, sans toucher au texte.
        L&apos;article est enregistré en brouillon tant que vous ne choisissez pas « Créer et publier ».
      </p>
      <ArticleEditor />
    </>
  );
}
