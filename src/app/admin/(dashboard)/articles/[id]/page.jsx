import { notFound } from "next/navigation";
import Link from "next/link";
import { eq } from "drizzle-orm";
import { db } from "../../../../../lib/db";
import { posts } from "../../../../../db/schema";
import ArticleEditor from "../ArticleEditor";
import { Notice } from "../../_components/ui";

export const metadata = { title: "Modifier un article" };

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

// Accès protégé par le layout (dashboard) : sans session, redirection vers /admin/login.
export default async function EditArticlePage({ params, searchParams }) {
  const { id } = await params;
  const sp = await searchParams;
  if (!UUID.test(id)) notFound();

  const [post] = await db
    .select({
      id: posts.id,
      title: posts.title,
      slug: posts.slug,
      excerpt: posts.excerpt,
      seoTitle: posts.seoTitle,
      seoDescription: posts.seoDescription,
      content: posts.content,
      faq: posts.faq,
      topic: posts.topic,
      source: posts.source,
      coverImageUrl: posts.coverImageUrl,
      publishedAt: posts.publishedAt,
    })
    .from(posts)
    .where(eq(posts.id, id))
    .limit(1);
  if (!post) notFound();

  const created = sp?.ok === "cree" || sp?.ok === "cree-en-ligne";
  const notice = created ? (
    <Notice tone={sp?.image === "echec" ? "warning" : "success"}>
      {sp?.ok === "cree-en-ligne" ? "Article créé et mis en ligne." : "Brouillon créé."}
      {sp?.image === "echec" && " L'image de couverture n'a pas pu être générée : l'article utilisera l'image par défaut."}
    </Notice>
  ) : null;

  return (
    <>
      <nav aria-label="Fil d'Ariane" className="mb-2 text-sm">
        <Link href="/admin/articles" className="font-semibold text-emerald-800 hover:underline">Articles</Link>
        <span aria-hidden="true" className="mx-1.5 text-slate-500">/</span>
        <span className="text-slate-700">Modifier</span>
      </nav>
      <h1 className="mb-6 text-2xl font-semibold tracking-tight text-slate-950">{post.title}</h1>
      <ArticleEditor post={{ ...post, publishedAt: post.publishedAt ? post.publishedAt.toISOString() : null }} notice={notice} />
    </>
  );
}
