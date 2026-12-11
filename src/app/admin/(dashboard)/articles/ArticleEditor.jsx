"use client";

import { useActionState, useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { saveArticle } from "../actions";
import FaqFields, { faqToRows } from "../FaqFields";
import ConfirmDialog from "../_components/ConfirmDialog";
import { Notice, Badge, inputCls, labelCls, formatDate } from "../_components/ui";
import {
  SEO_TITLE_MAX,
  SEO_DESCRIPTION_MIN,
  SEO_DESCRIPTION_MAX,
  SERP_TITLE_MAX,
  checkSeoHealth,
  serpTitle,
  serpDescription,
} from "../../../../lib/admin/seo-health";
import { cleanPastedHtml, plainTextToHtml } from "../../../../lib/admin/clean-html";
import ContentToolbar from "./ContentToolbar";
import AssistPanel from "./AssistPanel";

/**
 * Éditeur d'article unique (création et modification) : texte, SEO, FAQ, thème et
 * publication dans un seul formulaire, avec une barre d'enregistrement toujours visible.
 */

function Counter({ id, length, min, max }) {
  const bad = (max && length > max) || (min && length > 0 && length < min);
  return (
    <p id={id} aria-live="polite" className={`mt-1 text-xs ${bad ? "font-semibold text-red-700" : "text-slate-600"}`}>
      {length} caractère{length > 1 ? "s" : ""}
      {min && max ? ` · attendu : ${min} à ${max}` : max ? ` · maximum ${max}` : ""}
    </p>
  );
}

function FieldError({ id, children }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1 text-sm font-semibold text-red-700">
      {children}
    </p>
  );
}

function GooglePreview({ title, seoTitle, seoDescription, excerpt, slug }) {
  const fullTitle = serpTitle({ seoTitle, title }) || "Titre de l'article | Suzali Conseil";
  const description = serpDescription({ seoDescription, excerpt });
  const shownTitle = fullTitle.length > SERP_TITLE_MAX ? `${fullTitle.slice(0, SERP_TITLE_MAX - 1)}…` : fullTitle;
  return (
    <figure className="rounded-lg border border-slate-200 bg-white p-3">
      <figcaption className="mb-2 text-xs font-semibold text-slate-600">Aperçu dans Google (approximatif)</figcaption>
      <p className="truncate text-xs text-slate-700">suzaliconseil.com › actualites › {slug || "adresse-de-l-article"}</p>
      <p className="mt-0.5 text-[17px] leading-snug text-[#1a0dab]">{shownTitle}</p>
      <p className="mt-0.5 line-clamp-2 text-[13px] leading-snug text-slate-700">{description}</p>
    </figure>
  );
}

export default function ArticleEditor({ post = null, notice = null }) {
  const isNew = !post;
  const formId = useId();
  const formRef = useRef(null);
  const contentRef = useRef(null);
  const saveRef = useRef(null);

  const [published, setPublished] = useState(Boolean(post?.publishedAt));
  const [dirty, setDirty] = useState(false);
  const [state, formAction, pending] = useActionState(async (prev, formData) => {
    const result = await saveArticle(prev, formData);
    // Après un enregistrement réussi : plus de modifications en attente.
    if (result?.ok) {
      setDirty(false);
      setPublished(Boolean(result.published));
    }
    return result;
  }, null);

  const [title, setTitle] = useState(post?.title || "");
  const [excerpt, setExcerpt] = useState(post?.excerpt || "");
  const [seoTitle, setSeoTitle] = useState(post?.seoTitle || "");
  const [seoDescription, setSeoDescription] = useState(post?.seoDescription || "");
  const [content, setContent] = useState(post?.content || "");
  const [topic, setTopic] = useState(post?.topic === "digital" ? "digital" : "commercial");
  const [faqRows, setFaqRows] = useState(() => {
    const rows = faqToRows(post?.faq);
    return rows.length ? rows : [{ key: "new-0", question: "", answer: "" }];
  });
  const [view, setView] = useState("edit");
  const [cleanPaste, setCleanPaste] = useState(true);
  const [pasteNotice, setPasteNotice] = useState("");
  const [unpublishOpen, setUnpublishOpen] = useState(false);

  const fieldErrors = state?.fieldErrors || {};
  const ids = {
    title: `${formId}-title`,
    excerpt: `${formId}-excerpt`,
    seoTitle: `${formId}-seo-title`,
    seoDescription: `${formId}-seo-desc`,
    content: `${formId}-content`,
    topic: `${formId}-topic`,
  };

  // Quitter la page avec des modifications non enregistrées : le navigateur demande confirmation.
  useEffect(() => {
    if (!dirty) return undefined;
    const onBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [dirty]);

  // Ctrl+S / Cmd+S : enregistrer.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (!pending) formRef.current?.requestSubmit(saveRef.current);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [pending]);

  const touch = (setter) => (value) => {
    setter(value);
    setDirty(true);
  };

  const faqCount = faqRows.filter((r) => r.question.trim() && r.answer.trim()).length;
  const health = useMemo(
    () => checkSeoHealth({ title, seoTitle, seoDescription, excerpt, faqCount }),
    [title, seoTitle, seoDescription, excerpt, faqCount],
  );
  const words = useMemo(() => {
    const text = content.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").trim();
    return text ? text.split(/\s+/).length : 0;
  }, [content]);

  const onPaste = (e) => {
    if (!cleanPaste) return;
    const html = e.clipboardData.getData("text/html");
    const plain = e.clipboardData.getData("text/plain");
    let insert = null;
    if (html) insert = cleanPastedHtml(html);
    else if (plain && /\n\s*\n/.test(plain) && !/<[a-z][\s\S]*>/i.test(plain)) insert = plainTextToHtml(plain);
    if (!insert) return;
    e.preventDefault();
    const el = e.currentTarget;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const next = content.slice(0, start) + insert + content.slice(end);
    setContent(next);
    setDirty(true);
    setPasteNotice("Collage nettoyé : la mise en forme a été convertie en HTML simple, le texte est inchangé.");
    requestAnimationFrame(() => {
      el.selectionStart = el.selectionEnd = start + insert.length;
    });
  };

  const seoHelpTitle = `${ids.seoTitle}-count`;
  const seoHelpDesc = `${ids.seoDescription}-count`;
  const describedBy = (...list) => list.filter(Boolean).join(" ") || undefined;
  const statusMessage = state?.ok ? state.message : null;

  return (
    <form
      ref={formRef}
      id={formId}
      action={formAction}
      noValidate
      onChange={() => setDirty(true)}
      className="pb-28"
    >
      {post && <input type="hidden" name="postId" value={post.id} />}

      {notice && <div className="mb-4">{notice}</div>}
      {state && !state.ok && (
        <Notice tone="error" className="mb-4">
          <p className="font-semibold">{state.error}</p>
          {state.fieldErrors && (
            <ul className="mt-1 list-disc pl-5">
              {Object.entries(state.fieldErrors).map(([key, message]) => (
                <li key={key}>{message}</li>
              ))}
            </ul>
          )}
        </Notice>
      )}

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_22rem]">
        {/* Colonne principale */}
        <div className="min-w-0 space-y-6">
          <section aria-labelledby={`${formId}-h-text`} className="space-y-5 rounded-xl border border-slate-200 bg-white p-5">
            <h2 id={`${formId}-h-text`} className="text-base font-semibold text-slate-950">Texte de l&apos;article</h2>

            <div>
              <label htmlFor={ids.title} className={labelCls}>
                Titre de l&apos;article (H1) <span aria-hidden="true">*</span>
                <span className="sr-only"> (obligatoire)</span>
              </label>
              <input
                id={ids.title}
                name="title"
                type="text"
                required
                maxLength={120}
                value={title}
                onChange={(e) => touch(setTitle)(e.target.value)}
                aria-invalid={fieldErrors.title ? "true" : undefined}
                aria-describedby={describedBy(`${ids.title}-help`, fieldErrors.title && `${ids.title}-error`)}
                className={`${inputCls} text-base font-semibold`}
              />
              <p id={`${ids.title}-help`} className="mt-1 text-xs text-slate-600">
                Affiché en haut de la page. {isNew ? "L'adresse de la page en sera tirée à la création, puis ne changera plus." : "L'adresse de la page ne change pas."}
              </p>
              <FieldError id={`${ids.title}-error`}>{fieldErrors.title}</FieldError>
            </div>

            <div>
              <label htmlFor={ids.excerpt} className={labelCls}>Résumé (extrait)</label>
              <textarea
                id={ids.excerpt}
                name="excerpt"
                rows={2}
                value={excerpt}
                onChange={(e) => touch(setExcerpt)(e.target.value)}
                aria-describedby={`${ids.excerpt}-help`}
                className={`${inputCls} resize-y`}
              />
              <p id={`${ids.excerpt}-help`} className="mt-1 text-xs text-slate-600">
                Une ou deux phrases affichées sous le titre dans la liste des actualités. Différent de la description SEO (colonne de droite).
              </p>
            </div>

            <div>
              <div className="mb-2 flex flex-wrap items-end justify-between gap-2">
                <label htmlFor={ids.content} className={labelCls}>
                  Contenu <span aria-hidden="true">*</span>
                  <span className="sr-only"> (obligatoire)</span>
                </label>
                <div role="group" aria-label="Mode d'affichage du contenu" className="flex rounded-lg bg-slate-100 p-0.5">
                  {[
                    ["edit", "Édition"],
                    ["preview", "Aperçu"],
                  ].map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setView(key)}
                      aria-pressed={view === key}
                      className={`rounded-md px-3 py-1 text-sm font-semibold ${view === key ? "bg-white text-slate-950 shadow-sm" : "text-slate-700"}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Le champ reste dans le formulaire en mode Aperçu (masqué), pour être envoyé. */}
              <div hidden={view !== "edit"}>
                <ContentToolbar textareaRef={contentRef} value={content} onChange={touch(setContent)} />
                <textarea
                  ref={contentRef}
                  id={ids.content}
                  name="content"
                  required
                  rows={24}
                  value={content}
                  onChange={(e) => touch(setContent)(e.target.value)}
                  onPaste={onPaste}
                  aria-invalid={fieldErrors.content ? "true" : undefined}
                  aria-describedby={describedBy(`${ids.content}-help`, fieldErrors.content && `${ids.content}-error`)}
                  spellCheck
                  lang="fr"
                  className={`${inputCls} resize-y rounded-t-none font-mono text-[13px] leading-relaxed`}
                  placeholder="<p>Paragraphe…</p>&#10;<h2>Sous-titre</h2>&#10;<p>…</p>"
                />
                <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                  <p id={`${ids.content}-help`} className="text-xs text-slate-600">
                    HTML simple : &lt;h2&gt;, &lt;h3&gt;, &lt;p&gt;, &lt;ul&gt;&lt;li&gt;, &lt;strong&gt;, &lt;a href&gt;. Collez directement depuis Google Docs. · {words} mots, environ {Math.max(1, Math.round(words / 220))} min de lecture
                  </p>
                  <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
                    <input type="checkbox" checked={cleanPaste} onChange={(e) => setCleanPaste(e.target.checked)} className="h-4 w-4 rounded border-slate-400" />
                    Nettoyer le texte collé (Google Docs, Word)
                  </label>
                </div>
                {pasteNotice && <p role="status" className="mt-1 text-xs font-semibold text-emerald-800">{pasteNotice}</p>}
                <FieldError id={`${ids.content}-error`}>{fieldErrors.content}</FieldError>
              </div>

              {view === "preview" && (
                <div className="rounded-lg border border-slate-200 bg-[#fcfdfc] p-5">
                  <p className="mb-3 text-xs font-semibold text-slate-600">Aperçu du texte (mise en page proche du site)</p>
                  <h1 className="mb-4 text-2xl font-semibold text-slate-950">{title || "Titre de l'article"}</h1>
                  {content.trim() ? (
                    <div
                      className="prose max-w-none prose-headings:font-heading prose-a:text-emerald-800"
                      // Contenu saisi par l'équipe, rendu tel que la page article le rendra.
                      dangerouslySetInnerHTML={{ __html: content }}
                    />
                  ) : (
                    <p className="text-sm text-slate-600">Le contenu est vide.</p>
                  )}
                </div>
              )}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <FaqFields
              rows={faqRows}
              onChange={(rows) => {
                setFaqRows(rows);
                setDirty(true);
              }}
              error={fieldErrors.faq}
            />
          </section>
        </div>

        {/* Colonne latérale */}
        <aside className="space-y-6" aria-label="Réglages de l'article">
          <section aria-labelledby={`${formId}-h-pub`} className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 id={`${formId}-h-pub`} className="mb-3 text-base font-semibold text-slate-950">Publication</h2>
            {isNew ? (
              <div className="space-y-3 text-sm text-slate-700">
                <p>L&apos;article est créé en brouillon, sauf si vous choisissez « Créer et publier ».</p>
                <label className="flex items-start gap-2">
                  <input type="checkbox" name="generateImage" value="true" defaultChecked className="mt-0.5 h-4 w-4 rounded border-slate-400" />
                  <span>Générer l&apos;image de couverture par IA (OpenAI)</span>
                </label>
              </div>
            ) : (
              <dl className="space-y-2 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <dt className="text-slate-600">Statut</dt>
                  <dd><Badge tone={published ? "green" : "amber"}>{published ? "En ligne" : "Brouillon"}</Badge></dd>
                </div>
                {post.publishedAt && (
                  <div className="flex justify-between gap-2">
                    <dt className="text-slate-600">Publié le</dt>
                    <dd className="text-slate-900">{formatDate(post.publishedAt)}</dd>
                  </div>
                )}
                <div className="flex justify-between gap-2">
                  <dt className="text-slate-600">Origine</dt>
                  <dd className="text-slate-900">{post.source === "auto" ? "Générateur IA" : "Écrit à la main"}</dd>
                </div>
                <div>
                  <dt className="text-slate-600">Adresse</dt>
                  <dd className="mt-0.5 break-all font-mono text-xs text-slate-900">/actualites/{post.slug}</dd>
                </div>
                {published && (
                  <dd>
                    <a href={`/actualites/${post.slug}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-emerald-800 hover:underline">
                      Voir l&apos;article en ligne <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                      <span className="sr-only">(nouvel onglet)</span>
                    </a>
                  </dd>
                )}
              </dl>
            )}

            <div className="mt-4">
              <label htmlFor={ids.topic} className={labelCls}>Thème</label>
              <select id={ids.topic} name="topic" value={topic} onChange={(e) => touch(setTopic)(e.target.value)} className={inputCls}>
                <option value="commercial">Commercial</option>
                <option value="digital">Digital</option>
              </select>
            </div>
            {!isNew && post.coverImageUrl && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={post.coverImageUrl} alt="Image de couverture actuelle" className="mt-4 aspect-[1200/630] w-full rounded-lg object-cover" loading="lazy" />
            )}
          </section>

          <section aria-labelledby={`${formId}-h-seo`} className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 id={`${formId}-h-seo`} className="text-base font-semibold text-slate-950">Référencement (Google)</h2>
              <Badge tone={{ ok: "green", warn: "amber", error: "red" }[health.level]}>
                {{ ok: "Correct", warn: "À améliorer", error: "À corriger" }[health.level]}
              </Badge>
            </div>

            <div>
              <label htmlFor={ids.seoTitle} className={labelCls}>Titre SEO</label>
              <input
                id={ids.seoTitle}
                name="seoTitle"
                type="text"
                maxLength={SEO_TITLE_MAX}
                value={seoTitle}
                onChange={(e) => touch(setSeoTitle)(e.target.value)}
                aria-invalid={fieldErrors.seoTitle ? "true" : undefined}
                aria-describedby={describedBy(seoHelpTitle, fieldErrors.seoTitle && `${ids.seoTitle}-error`)}
                className={inputCls}
              />
              <Counter id={seoHelpTitle} length={seoTitle.length} max={SEO_TITLE_MAX} />
              <FieldError id={`${ids.seoTitle}-error`}>{fieldErrors.seoTitle}</FieldError>
            </div>

            <div>
              <label htmlFor={ids.seoDescription} className={labelCls}>Description SEO</label>
              <textarea
                id={ids.seoDescription}
                name="seoDescription"
                rows={4}
                maxLength={SEO_DESCRIPTION_MAX + 40}
                value={seoDescription}
                onChange={(e) => touch(setSeoDescription)(e.target.value)}
                aria-invalid={fieldErrors.seoDescription ? "true" : undefined}
                aria-describedby={describedBy(seoHelpDesc, fieldErrors.seoDescription && `${ids.seoDescription}-error`)}
                className={`${inputCls} resize-y`}
              />
              <Counter id={seoHelpDesc} length={seoDescription.trim().length} min={SEO_DESCRIPTION_MIN} max={SEO_DESCRIPTION_MAX} />
              <FieldError id={`${ids.seoDescription}-error`}>{fieldErrors.seoDescription}</FieldError>
            </div>

            <GooglePreview title={title} seoTitle={seoTitle} seoDescription={seoDescription} excerpt={excerpt} slug={post?.slug} />

            {health.issues.length > 0 && (
              <ul className="space-y-1.5 text-sm" aria-label="Points à vérifier">
                {health.issues.map((issue) => (
                  <li key={issue.text} className={`flex gap-2 ${issue.level === "error" ? "text-red-800" : "text-amber-900"}`}>
                    <span aria-hidden="true">{issue.level === "error" ? "✕" : "!"}</span>
                    <span>
                      <span className="sr-only">{issue.level === "error" ? "Erreur : " : "Conseil : "}</span>
                      {issue.text}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <AssistPanel
            postId={post?.id}
            title={title}
            content={content}
            faqRows={faqRows}
            onUseSeo={({ seoTitle: t, seoDescription: d }) => {
              setSeoTitle(t);
              setSeoDescription(d);
              setDirty(true);
            }}
            onAddFaq={(items) => {
              const kept = faqRows.filter((r) => r.question.trim() || r.answer.trim());
              const added = items.map((item, i) => ({ key: `ai-${Date.now()}-${i}`, ...item }));
              setFaqRows([...kept, ...added].slice(0, 8));
              setDirty(true);
            }}
            onContentChange={(next) => {
              setContent(next);
              setDirty(true);
            }}
          />

          {!isNew && !published && (
            <section className="rounded-xl border border-red-200 bg-white p-5">
              <h2 className="text-base font-semibold text-slate-950">Supprimer le brouillon</h2>
              <p className="mt-1 text-sm text-slate-700">
                Seuls les brouillons se suppriment. Si cet article a déjà été en ligne, préférez une fusion avec redirection 301.
              </p>
              <ConfirmDialog
                trigger="Supprimer ce brouillon…"
                triggerClassName="mt-3 rounded-lg border border-red-300 px-3 py-2 text-sm font-semibold text-red-800 hover:bg-red-50"
                title="Supprimer ce brouillon ?"
                confirmLabel="Supprimer définitivement"
                tone="danger"
                deleteDraft={post.id}
              >
                « {post.title} » sera supprimé de la base. Cette action est irréversible.
              </ConfirmDialog>
            </section>
          )}
        </aside>
      </div>

      {/* Barre d'enregistrement toujours visible */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-slate-200 bg-white/95 backdrop-blur lg:left-60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <p role="status" aria-live="polite" className="text-sm text-slate-700">
            {pending
              ? "Enregistrement…"
              : dirty
                ? "Modifications non enregistrées"
                : statusMessage || (isNew ? "Nouvel article" : "Tout est enregistré")}
            <span className="hidden text-slate-500 sm:inline"> · Ctrl+S pour enregistrer</span>
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/admin/articles" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100">
              Retour à la liste
            </Link>
            {!isNew && published && (
              <button
                type="button"
                onClick={() => setUnpublishOpen(true)}
                disabled={pending}
                className="rounded-lg border border-amber-300 px-3 py-2 text-sm font-semibold text-amber-900 hover:bg-amber-50 disabled:opacity-50"
              >
                Retirer du site…
              </button>
            )}
            <button
              ref={saveRef}
              type="submit"
              name="intent"
              value="save"
              disabled={pending}
              className={`rounded-lg px-4 py-2 text-sm font-semibold disabled:opacity-50 ${
                published ? "bg-[#0D332B] text-white hover:bg-[#1a4d43]" : "border border-slate-300 bg-white text-slate-900 hover:bg-slate-50"
              }`}
            >
              {isNew ? "Créer le brouillon" : published ? "Enregistrer" : "Enregistrer le brouillon"}
            </button>
            {!published && (
              <button
                type="submit"
                name="intent"
                value="publish"
                disabled={pending}
                className="rounded-lg bg-[#0D332B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1a4d43] disabled:opacity-50"
              >
                {isNew ? "Créer et publier" : "Enregistrer et publier"}
              </button>
            )}
          </div>
        </div>
      </div>

      <ConfirmDialog
        open={unpublishOpen}
        onClose={() => setUnpublishOpen(false)}
        title="Retirer cet article du site ?"
        confirmLabel="Retirer du site"
        tone="warning"
        submitIntent="unpublish"
        formId={formId}
      >
        L&apos;adresse /actualites/{post?.slug} renverra une page introuvable (404) et perdra son référencement. Si
        l&apos;article fait doublon avec un autre, mieux vaut le fusionner et poser une redirection 301. Vos modifications
        en cours seront aussi enregistrées.
      </ConfirmDialog>
    </form>
  );
}
