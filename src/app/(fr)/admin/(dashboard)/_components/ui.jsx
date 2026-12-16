import Link from "next/link";
import { CheckCircle2, AlertTriangle, XCircle, Info } from "lucide-react";

/*
 * Briques d'interface de l'admin (composants serveur, sans état).
 * Contraste : le texte secondaire est en slate-600 (7:1 sur blanc), jamais en gris clair.
 */

export function PageHeader({ title, description, actions }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold tracking-tight text-slate-950">{title}</h1>
        {description && <p className="mt-1 max-w-2xl text-sm text-slate-600">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({ title, description, actions, children, className = "", as: Tag = "section", headingLevel = 2 }) {
  const Heading = `h${headingLevel}`;
  return (
    <Tag className={`rounded-xl border border-slate-200 bg-white ${className}`}>
      {(title || actions) && (
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div className="min-w-0">
            {title && <Heading className="text-base font-semibold text-slate-950">{title}</Heading>}
            {description && <p className="mt-0.5 text-sm text-slate-600">{description}</p>}
          </div>
          {actions}
        </div>
      )}
      <div className="p-5">{children}</div>
    </Tag>
  );
}

const BADGE_TONES = {
  green: "bg-emerald-50 text-emerald-800 ring-emerald-200",
  amber: "bg-amber-50 text-amber-900 ring-amber-200",
  red: "bg-red-50 text-red-800 ring-red-200",
  sky: "bg-sky-50 text-sky-800 ring-sky-200",
  slate: "bg-slate-100 text-slate-700 ring-slate-200",
  ink: "bg-[#0D332B] text-white ring-[#0D332B]",
};

export function Badge({ tone = "slate", children, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-semibold ring-1 ring-inset ${BADGE_TONES[tone]} ${className}`}>
      {children}
    </span>
  );
}

export function PublishBadge({ published }) {
  return <Badge tone={published ? "green" : "amber"}>{published ? "En ligne" : "Brouillon"}</Badge>;
}

export const INQUIRY_STATUS = {
  new: { label: "À traiter", tone: "amber" },
  contacted: { label: "En cours", tone: "sky" },
  closed: { label: "Clôturée", tone: "slate" },
};

export function StatTile({ label, value, href, hint, tone = "default" }) {
  const body = (
    <>
      <p className="text-sm font-medium text-slate-600">{label}</p>
      <p className={`mt-1 text-3xl font-semibold tabular-nums tracking-tight ${tone === "alert" && Number(value) > 0 ? "text-amber-700" : "text-slate-950"}`}>
        {value}
      </p>
      {hint && <p className="mt-1 text-xs text-slate-600">{hint}</p>}
    </>
  );
  const cls = "block rounded-xl border border-slate-200 bg-white p-4";
  return href ? (
    <Link href={href} className={`${cls} transition-colors hover:border-emerald-300 hover:bg-emerald-50/40`}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function EmptyState({ title, children, action }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
      <p className="font-semibold text-slate-900">{title}</p>
      {children && <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">{children}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

const NOTICE_STYLES = {
  success: { cls: "border-emerald-200 bg-emerald-50 text-emerald-900", Icon: CheckCircle2 },
  warning: { cls: "border-amber-200 bg-amber-50 text-amber-950", Icon: AlertTriangle },
  error: { cls: "border-red-200 bg-red-50 text-red-900", Icon: XCircle },
  info: { cls: "border-sky-200 bg-sky-50 text-sky-950", Icon: Info },
};

export function Notice({ tone = "info", children, className = "" }) {
  const { cls, Icon } = NOTICE_STYLES[tone];
  return (
    <div role={tone === "error" ? "alert" : "status"} className={`flex gap-2.5 rounded-lg border px-4 py-3 text-sm ${cls} ${className}`}>
      <Icon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function ButtonLink({ href, children, variant = "primary", ...rest }) {
  const styles = {
    primary: "bg-[#0D332B] text-white hover:bg-[#1a4d43]",
    secondary: "border border-slate-300 bg-white text-slate-800 hover:bg-slate-50",
  };
  return (
    <Link href={href} className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold ${styles[variant]}`} {...rest}>
      {children}
    </Link>
  );
}

/** Pagination par liens (fonctionne sans JavaScript, garde les filtres de l'URL). */
export function Pagination({ basePath, params, page, pageCount, total, noun }) {
  if (pageCount <= 1) return <p className="mt-4 text-sm text-slate-600">{total} {noun}</p>;
  const hrefFor = (p) => {
    const sp = new URLSearchParams(Object.entries(params).filter(([, v]) => v));
    if (p > 1) sp.set("page", String(p));
    else sp.delete("page");
    const qs = sp.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };
  const linkCls = "rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-semibold text-slate-800 hover:bg-slate-50";
  return (
    <nav aria-label="Pagination" className="mt-4 flex flex-wrap items-center justify-between gap-3">
      <p className="text-sm text-slate-600">
        Page {page} sur {pageCount} · {total} {noun}
      </p>
      <div className="flex gap-2">
        {page > 1 ? (
          <Link href={hrefFor(page - 1)} className={linkCls} rel="prev">
            Précédent
          </Link>
        ) : (
          <span aria-disabled="true" className={`${linkCls} cursor-not-allowed opacity-50`}>Précédent</span>
        )}
        {page < pageCount ? (
          <Link href={hrefFor(page + 1)} className={linkCls} rel="next">
            Suivant
          </Link>
        ) : (
          <span aria-disabled="true" className={`${linkCls} cursor-not-allowed opacity-50`}>Suivant</span>
        )}
      </div>
    </nav>
  );
}

export const inputCls =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 focus:border-[#0D332B] focus:outline-none focus:ring-2 focus:ring-[#0D332B]/20 aria-[invalid=true]:border-red-500";

export const labelCls = "mb-1 block text-sm font-semibold text-slate-800";

export function formatDate(value, withTime = false) {
  if (!value) return "";
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
    timeZone: "Europe/Paris",
  }).format(new Date(value));
}
