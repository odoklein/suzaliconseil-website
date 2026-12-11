"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { Sparkles } from "lucide-react";
import { suggestSeoAction, suggestFaqAction, checkOverlapAction } from "../actions";
import { suggestInternalLinks } from "../../../../lib/admin/link-suggestions";

/**
 * Vérifications et aide IA de l'éditeur. L'IA ne fait que proposer : rien n'est
 * enregistré tant que l'équipe n'a pas cliqué « Utiliser » puis « Enregistrer ».
 */

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Pose un lien sur la première occurrence de `phrase` hors balise, hors lien et hors titre. */
export function insertLink(html, phrase, href) {
  const re = new RegExp(escapeRe(phrase), "g");
  let match;
  while ((match = re.exec(html))) {
    const before = html.slice(0, match.index);
    const insideTag = before.lastIndexOf("<") > before.lastIndexOf(">");
    const insideLink = (before.match(/<a[\s>]/gi) || []).length > (before.match(/<\/a>/gi) || []).length;
    const lastHeadingOpen = before.search(/<h[1-6][^>]*>(?![\s\S]*<h[1-6][^>]*>)/i);
    const lastHeadingClose = before.search(/<\/h[1-6]>(?![\s\S]*<\/h[1-6]>)/i);
    const insideHeading = lastHeadingOpen > -1 && lastHeadingOpen > lastHeadingClose;
    if (!insideTag && !insideLink && !insideHeading) {
      return `${before}<a href="${href}">${match[0]}</a>${html.slice(match.index + match[0].length)}`;
    }
  }
  return null;
}

function Section({ title, children }) {
  return (
    <div className="space-y-2 border-t border-slate-100 pt-4 first:border-t-0 first:pt-0">
      <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
      {children}
    </div>
  );
}

const KIND_LABEL = { service: "Page service", reserved: "Sujet réservé à l'équipe", article: "Article existant" };

export default function AssistPanel({ postId, title, content, faqRows, onUseSeo, onAddFaq, onContentChange }) {
  const [overlaps, setOverlaps] = useState(null);
  const [seo, setSeo] = useState(null);
  const [faq, setFaq] = useState(null);
  const [linkNotice, setLinkNotice] = useState("");
  const [seoPending, startSeo] = useTransition();
  const [faqPending, startFaq] = useTransition();

  // Alerte de cannibalisation : recalculée peu après chaque modification du titre.
  useEffect(() => {
    if (!title.trim()) return undefined;
    const timer = setTimeout(async () => {
      const result = await checkOverlapAction({ title, postId });
      if (result?.ok) setOverlaps(result.overlaps);
    }, 700);
    return () => clearTimeout(timer);
  }, [title, postId]);

  const links = useMemo(() => suggestInternalLinks(content), [content]);

  const askSeo = () =>
    startSeo(async () => {
      setSeo(null);
      setSeo(await suggestSeoAction({ title, content }));
    });

  const askFaq = () =>
    startFaq(async () => {
      setFaq(null);
      const existing = faqRows.filter((r) => r.question.trim()).map((r) => ({ question: r.question }));
      setFaq(await suggestFaqAction({ title, content, existing }));
    });

  const addLink = (s) => {
    const next = insertLink(content, s.phrase, s.href);
    if (next) {
      onContentChange(next);
      setLinkNotice(`Lien vers « ${s.label} » posé sur « ${s.phrase} ». Vérifiez dans l'aperçu, puis enregistrez.`);
    } else {
      setLinkNotice(`« ${s.phrase} » n'apparaît que dans un titre ou un lien : ajoutez le lien à la main.`);
    }
  };

  return (
    <section aria-labelledby="assist-heading" className="space-y-4 rounded-xl border border-slate-200 bg-white p-5">
      <h2 id="assist-heading" className="flex items-center gap-2 text-base font-semibold text-slate-950">
        <Sparkles aria-hidden="true" className="h-4 w-4 text-emerald-700" />
        Vérifications et aide
      </h2>

      <Section title="Doublons (une recherche = une seule page)">
        {!title.trim() ? (
          <p className="text-sm text-slate-600">Saisissez un titre pour vérifier qu&apos;aucune page ne vise déjà ce sujet.</p>
        ) : overlaps === null ? (
          <p className="text-sm text-slate-600">Vérification…</p>
        ) : overlaps.length === 0 ? (
          <p className="text-sm text-emerald-800">Aucune page Suzali ne semble viser ce sujet.</p>
        ) : (
          <div role="status" className="space-y-2">
            <p className="text-sm font-semibold text-amber-900">Ce titre ressemble à :</p>
            <ul className="space-y-1.5 text-sm">
              {overlaps.map((o) => (
                <li key={`${o.kind}-${o.label}`} className="rounded-md bg-amber-50 px-2.5 py-1.5 text-amber-950">
                  <span className="block text-xs font-semibold">{KIND_LABEL[o.kind]}</span>
                  {o.href ? (
                    <a href={o.href} target="_blank" rel="noopener noreferrer" className="underline">
                      {o.label}
                    </a>
                  ) : (
                    o.label
                  )}
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-700">Changez d&apos;angle, ou enrichissez la page existante plutôt que d&apos;en créer une nouvelle.</p>
          </div>
        )}
      </Section>

      <Section title="Liens internes suggérés">
        {links.length === 0 ? (
          <p className="text-sm text-slate-600">Aucune suggestion : les pages services évoquées dans le texte sont déjà liées.</p>
        ) : (
          <ul className="space-y-2">
            {links.map((s) => (
              <li key={s.href} className="rounded-md border border-slate-200 p-2.5 text-sm">
                <p className="font-semibold text-slate-900">{s.label}</p>
                <p className="mt-0.5 text-xs text-slate-700">« {s.sentence} »</p>
                <button
                  type="button"
                  onClick={() => addLink(s)}
                  className="mt-1.5 text-xs font-semibold text-emerald-800 hover:underline"
                >
                  Poser le lien sur « {s.phrase} »
                </button>
              </li>
            ))}
          </ul>
        )}
        {linkNotice && <p role="status" className="text-xs font-semibold text-emerald-800">{linkNotice}</p>}
      </Section>

      <Section title="Aide IA (propositions à relire)">
        <p className="text-xs text-slate-600">
          Propositions d&apos;OpenAI tirées du texte de l&apos;article. Toute proposition contenant un chiffre absent du texte est écartée.
        </p>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={askSeo}
            disabled={seoPending || !content.trim()}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 disabled:opacity-50"
          >
            {seoPending ? "Rédaction…" : "Proposer titre et description SEO"}
          </button>
          <button
            type="button"
            onClick={askFaq}
            disabled={faqPending || !content.trim()}
            className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-900 hover:bg-slate-50 disabled:opacity-50"
          >
            {faqPending ? "Rédaction…" : "Proposer une FAQ"}
          </button>
        </div>

        <div aria-live="polite" className="space-y-3">
          {seo && !seo.ok && <p className="text-sm font-semibold text-red-700">{seo.error}</p>}
          {seo?.ok && (
            <ul className="space-y-2">
              {seo.options.map((o) => (
                <li key={o.seoTitle} className="rounded-md border border-slate-200 p-2.5 text-sm">
                  <p className="font-semibold text-[#1a0dab]">{o.seoTitle}</p>
                  <p className="mt-0.5 text-xs text-slate-700">{o.seoDescription}</p>
                  <p className="mt-1 text-xs text-slate-600">
                    {o.seoTitle.length} car. · {o.seoDescription.length} car.
                  </p>
                  <button type="button" onClick={() => onUseSeo(o)} className="mt-1 text-xs font-semibold text-emerald-800 hover:underline">
                    Utiliser cette proposition
                  </button>
                </li>
              ))}
            </ul>
          )}

          {faq && !faq.ok && <p className="text-sm font-semibold text-red-700">{faq.error}</p>}
          {faq?.ok && (
            <div className="space-y-2">
              <ul className="space-y-2">
                {faq.items.map((item) => (
                  <li key={item.question} className="rounded-md border border-slate-200 p-2.5 text-sm">
                    <p className="font-semibold text-slate-900">{item.question}</p>
                    <p className="mt-0.5 text-xs text-slate-700">{item.answer}</p>
                    <button type="button" onClick={() => onAddFaq([item])} className="mt-1 text-xs font-semibold text-emerald-800 hover:underline">
                      Ajouter à la FAQ
                    </button>
                  </li>
                ))}
              </ul>
              <button type="button" onClick={() => onAddFaq(faq.items)} className="text-sm font-semibold text-emerald-800 hover:underline">
                Tout ajouter ({faq.items.length})
              </button>
            </div>
          )}
        </div>
      </Section>
    </section>
  );
}
