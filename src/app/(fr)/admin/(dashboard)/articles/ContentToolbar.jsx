"use client";

/**
 * Petite barre d'outils au-dessus du champ HTML : entoure la sélection de la balise
 * voulue, pour que l'équipe n'ait pas à taper le HTML à la main.
 */

const ACTIONS = [
  { label: "Sous-titre H2", short: "H2", wrap: ["<h2>", "</h2>"], block: true },
  { label: "Sous-titre H3", short: "H3", wrap: ["<h3>", "</h3>"], block: true },
  { label: "Paragraphe", short: "¶", wrap: ["<p>", "</p>"], block: true },
  { label: "Gras", short: "G", wrap: ["<strong>", "</strong>"], className: "font-bold" },
  { label: "Italique", short: "I", wrap: ["<em>", "</em>"], className: "italic" },
  { label: "Liste à puces", short: "• Liste", list: true },
  { label: "Lien", short: "Lien", link: true },
];

export default function ContentToolbar({ textareaRef, value, onChange }) {
  const apply = (action) => {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = value.slice(start, end);
    let insert;

    if (action.list) {
      const lines = (selected || "Élément").split(/\n+/).map((l) => l.trim()).filter(Boolean);
      insert = `<ul>\n${lines.map((l) => `  <li>${l}</li>`).join("\n")}\n</ul>`;
    } else if (action.link) {
      const href = window.prompt("Adresse du lien (ex. /services/teleprospection-b2b) :", "/services/");
      if (!href) return;
      insert = `<a href="${href.replace(/"/g, "&quot;")}">${selected || "texte du lien"}</a>`;
    } else {
      const [open, close] = action.wrap;
      insert = `${open}${selected || action.label}${close}`;
      if (action.block && start > 0 && value[start - 1] !== "\n") insert = `\n${insert}`;
    }

    onChange(value.slice(0, start) + insert + value.slice(end));
    requestAnimationFrame(() => {
      el.focus();
      el.selectionStart = start;
      el.selectionEnd = start + insert.length;
    });
  };

  return (
    <div role="toolbar" aria-label="Mise en forme du contenu" className="flex flex-wrap gap-1 rounded-t-lg border border-b-0 border-slate-300 bg-slate-50 p-1">
      {ACTIONS.map((action) => (
        <button
          key={action.label}
          type="button"
          onClick={() => apply(action)}
          title={action.label}
          className={`rounded px-2.5 py-1 text-xs font-semibold text-slate-800 hover:bg-white ${action.className || ""}`}
        >
          <span aria-hidden="true">{action.short}</span>
          <span className="sr-only">{action.label}</span>
        </button>
      ))}
    </div>
  );
}
