"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  LayoutDashboard,
  FileText,
  SquarePen,
  Inbox,
  MessagesSquare,
  Sparkles,
  FolderOpen,
  ExternalLink,
  LogOut,
  Menu,
  X,
} from "lucide-react";

/**
 * Cadre de l'admin : menu latéral (tiroir sur mobile), lien d'évitement, repère de la
 * section active (aria-current) et pastilles « à traiter ».
 */

const NAV = [
  { href: "/admin", label: "Accueil", icon: LayoutDashboard, exact: true },
  { href: "/admin/articles", label: "Articles", icon: FileText, match: (p) => p.startsWith("/admin/articles") && p !== "/admin/articles/nouveau" },
  { href: "/admin/articles/nouveau", label: "Nouvel article", icon: SquarePen, exact: true },
  { href: "/admin/demandes", label: "Demandes", icon: Inbox, badge: "inquiries" },
  { href: "/admin/chat", label: "Messagerie", icon: MessagesSquare, badge: "chat" },
  { href: "/admin/generateur", label: "Générateur IA", icon: Sparkles },
  { href: "/admin/ressources", label: "Ressources", icon: FolderOpen },
];

function isActive(item, pathname) {
  if (item.match) return item.match(pathname);
  if (item.exact) return pathname === item.href;
  return pathname.startsWith(item.href);
}

function NavList({ pathname, badges, onNavigate }) {
  return (
    <ul className="space-y-1">
      {NAV.map((item) => {
        const active = isActive(item, pathname);
        const Icon = item.icon;
        const count = item.badge ? badges[item.badge] : 0;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors ${
                active ? "bg-white text-[#0D332B]" : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon aria-hidden="true" className="h-[18px] w-[18px] shrink-0" strokeWidth={2} />
              <span className="flex-1">{item.label}</span>
              {count > 0 && (
                <span
                  className={`min-w-6 rounded-full px-1.5 py-0.5 text-center text-xs font-bold ${
                    active ? "bg-[#0D332B] text-white" : "bg-[#b0ff5b] text-[#0D332B]"
                  }`}
                >
                  {count}
                  <span className="sr-only"> à traiter</span>
                </span>
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

function SidebarFooter() {
  return (
    <div className="space-y-1 border-t border-white/10 pt-3">
      <a
        href="/actualites"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-white/75 hover:bg-white/10 hover:text-white"
      >
        <ExternalLink aria-hidden="true" className="h-4 w-4" />
        Voir le blog
        <span className="sr-only"> (nouvel onglet)</span>
      </a>
      <form action="/api/admin/logout" method="POST">
        <button
          type="submit"
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium text-white/75 hover:bg-white/10 hover:text-white"
        >
          <LogOut aria-hidden="true" className="h-4 w-4" />
          Déconnexion
        </button>
      </form>
    </div>
  );
}

function Brand() {
  return (
    <Link href="/admin" className="flex items-center gap-2.5 px-3 text-white">
      <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-lg bg-[#b0ff5b] text-sm font-bold text-[#0D332B]">
        S
      </span>
      <span className="text-sm font-semibold tracking-wide">Suzali Admin</span>
    </Link>
  );
}

export default function AdminShell({ badges, children }) {
  const pathname = usePathname() || "/admin";
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);
  const menuButtonRef = useRef(null);

  // Tiroir mobile : Échap ferme, le focus va sur « Fermer » puis revient au bouton menu.
  useEffect(() => {
    if (!open) return undefined;
    const menuButton = menuButtonRef.current;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      menuButton?.focus();
    };
  }, [open]);

  return (
    <div className="admin-ui min-h-dvh bg-[#F4F6F5] text-slate-900">
      <a
        href="#admin-main"
        className="sr-only z-50 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-[#0D332B] shadow focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Aller au contenu
      </a>

      {/* Barre du haut (mobile et tablette) */}
      <header className="sticky top-0 z-30 flex items-center justify-between bg-[#0D332B] px-4 py-3 lg:hidden">
        <Brand />
        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="admin-drawer"
          className="relative rounded-lg p-2 text-white hover:bg-white/10"
        >
          <Menu aria-hidden="true" className="h-5 w-5" />
          <span className="sr-only">Ouvrir le menu</span>
          {(badges.inquiries > 0 || badges.chat > 0) && (
            <span aria-hidden="true" className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#b0ff5b]" />
          )}
        </button>
      </header>

      {/* Tiroir mobile */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div aria-hidden="true" className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <nav
            id="admin-drawer"
            aria-label="Menu de l'admin"
            className="absolute inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col gap-5 overflow-y-auto bg-[#0D332B] p-4"
          >
            <div className="flex items-center justify-between">
              <Brand />
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-2 text-white hover:bg-white/10"
              >
                <X aria-hidden="true" className="h-5 w-5" />
                <span className="sr-only">Fermer le menu</span>
              </button>
            </div>
            <div className="flex-1">
              <NavList pathname={pathname} badges={badges} onNavigate={() => setOpen(false)} />
            </div>
            <SidebarFooter />
          </nav>
        </div>
      )}

      <div className="lg:flex">
        {/* Menu latéral (ordinateur) */}
        <nav
          aria-label="Menu de l'admin"
          className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col gap-6 overflow-y-auto bg-[#0D332B] px-3 py-5 lg:flex"
        >
          <Brand />
          <div className="flex-1">
            <NavList pathname={pathname} badges={badges} />
          </div>
          <SidebarFooter />
        </nav>

        <main id="admin-main" tabIndex={-1} className="min-w-0 flex-1 px-4 py-6 outline-none sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
