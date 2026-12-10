"use client";

import { useId, useState } from "react";
import { Calendar, Phone, Users, Video } from "lucide-react";

/*
 * A drawn copy of the SuzaLink client portal (src/app/portal), for marketing pages.
 *
 * Honesty rules (PRODUCT.md, DESIGN.md):
 * - it shows ONLY what the real portal shows today: the four dashboard counters,
 *   the contact list with its statuses, and the meetings with date, status,
 *   visio link and notes. Add a feature here only once the portal has it.
 * - the data is illustrative (roles and sectors, never a person or a company),
 *   and the caption says so.
 */

const COUNTERS = [
  { label: "Contacts contactés par le SDR", value: "248", icon: Users },
  { label: "En attente (contactés)", value: "31", sub: "RDV à planifier", icon: Phone },
  { label: "RDV planifiés", value: "12", icon: Calendar, signal: true },
  { label: "Rendez-vous cette semaine", value: "4", icon: Calendar },
];

/* chip-status steps: 0 Contacté (grey) → 1 Qualifié (green) → 2 RDV planifié (lime). */
const CONTACTS = [
  { who: "Directrice financière", where: "ETI industrielle · Lyon", status: "RDV planifié", step: 2, when: "Aujourd'hui" },
  { who: "Directeur commercial", where: "Éditeur SaaS · Paris", status: "Qualifié", step: 1, when: "Aujourd'hui" },
  { who: "Gérant", where: "PME logistique · Lille", status: "Contacté", step: 0, when: "Hier" },
  { who: "DRH", where: "Groupe de services · Nantes", status: "RDV planifié", step: 2, when: "Hier" },
  { who: "Responsable achats", where: "Industrie · Bordeaux", status: "Contacté", step: 0, when: "Lun." },
];

const MEETINGS = [
  { day: "JEU.", time: "10:00", title: "Découverte · Directrice financière, ETI industrielle", status: "Planifié", step: 2, note: "Budget validé, décision au T1. Compte rendu d'appel joint.", visio: true },
  { day: "VEN.", time: "14:30", title: "Découverte · DRH, groupe de services", status: "Planifié", step: 2, note: "Souhaite une démo pour 3 sites.", visio: true },
  { day: "MAR.", time: "11:00", title: "Découverte · Directeur général, PME tech", status: "Terminé", step: 1, note: "Proposition envoyée par votre commercial." },
  { day: "LUN.", time: "16:00", title: "Découverte · Gérant, négoce", status: "Absent", step: 0, note: "Nouveau créneau proposé par l'équipe." },
];

const TABS = [
  { id: "dashboard", label: "Tableau de bord" },
  { id: "contacts", label: "Contacts" },
  { id: "meetings", label: "Rendez-vous" },
];

export default function PortalMock({ className = "", initialTab = "dashboard" }) {
  const [tab, setTab] = useState(initialTab);
  const uid = useId();

  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-[22px] bg-[#0D332B] text-[#F7FAF8] shadow-[0_50px_90px_-40px_rgba(13,51,43,0.65)] ring-1 ring-white/5">
        {/* Window bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 md:px-6">
          <p className="font-heading text-[15px] font-semibold tracking-[-0.02em]">
            SuzaLink <span className="font-normal text-[#B9CBC4]">· Espace client</span>
          </p>
          <span className="font-mono text-[11px] text-[#B9CBC4]">Mis à jour en continu</span>
        </div>

        {/* Tabs */}
        <div role="tablist" aria-label="Vues de l'espace client" className="flex gap-1 border-b border-white/10 px-3 pt-2 md:px-4">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                id={`${uid}-tab-${t.id}`}
                type="button"
                role="tab"
                aria-selected={active}
                aria-controls={`${uid}-panel-${t.id}`}
                onClick={() => setTab(t.id)}
                className={`relative px-3 pb-3 pt-2 text-[13px] font-semibold tracking-[-0.01em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0FF5B]/60 md:px-4 md:text-sm ${
                  active ? "text-[#F7FAF8]" : "text-[#B9CBC4] hover:text-[#F7FAF8]"
                }`}
              >
                {t.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 bottom-0 h-[2px] rounded-full bg-[#B0FF5B] transition-opacity duration-300 md:inset-x-4 ${active ? "opacity-100" : "opacity-0"}`}
                />
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`${uid}-panel-${tab}`}
          aria-labelledby={`${uid}-tab-${tab}`}
          className="min-h-[340px] p-4 md:p-6"
        >
          {tab === "dashboard" && <Dashboard />}
          {tab === "contacts" && <Contacts />}
          {tab === "meetings" && <Meetings />}
        </div>
      </div>
      <figcaption className="mt-3 font-mono text-[12px] text-[#4E605B]">
        Interface de l&apos;espace client SuzaLink · données d&apos;illustration
      </figcaption>
    </figure>
  );
}

function Dashboard() {
  return (
    <div>
      <p className="mb-4 text-[13px] text-[#B9CBC4]">Votre campagne, cette semaine</p>
      <ul className="grid grid-cols-2 gap-3">
        {COUNTERS.map(({ label, value, sub, icon: Icon, signal }) => (
          <li
            key={label}
            className={`rounded-xl p-4 ${signal ? "bg-[#B0FF5B] text-[#0D332B]" : "bg-white/[0.06]"}`}
          >
            <Icon size={16} aria-hidden="true" className={signal ? "text-[#0D332B]" : "text-[#B9CBC4]"} />
            <p className="mt-3 font-heading text-[2rem] font-semibold leading-none tracking-[-0.05em] tabular-nums">
              {value}
            </p>
            <p className={`mt-2 text-[12px] leading-snug ${signal ? "text-[#0D332B]/80" : "text-[#B9CBC4]"}`}>
              {label}
              {sub && <span className="block opacity-80">{sub}</span>}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Contacts() {
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[13px] text-[#B9CBC4]">Contacts appelés par l&apos;équipe</p>
        <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] text-[#B9CBC4]">
          Filtrer : tous les statuts
        </span>
      </div>
      <ul className="divide-y divide-white/10">
        {CONTACTS.map((c) => (
          <li key={c.who + c.where} className="flex items-center justify-between gap-3 py-3">
            <div className="min-w-0">
              <p className="truncate text-[14px] font-semibold">{c.who}</p>
              <p className="truncate text-[12px] text-[#B9CBC4]">{c.where}</p>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <span className="hidden font-mono text-[11px] text-[#B9CBC4] sm:inline">{c.when}</span>
              <span className="chip-status" data-step={c.step}>
                {c.status}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Meetings() {
  return (
    <div>
      <p className="mb-3 text-[13px] text-[#B9CBC4]">Rendez-vous à venir et passés</p>
      <ul className="space-y-2">
        {MEETINGS.map((m) => (
          <li key={m.title} className="flex gap-4 rounded-xl bg-white/[0.05] p-3 md:p-4">
            <div className="w-12 shrink-0 text-center">
              <p className="font-mono text-[11px] text-[#B9CBC4]">{m.day}</p>
              <p className="font-heading text-[15px] font-semibold tabular-nums">{m.time}</p>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <p className="text-[13.5px] font-semibold leading-snug">{m.title}</p>
                <span className="chip-status shrink-0" data-step={m.step}>
                  {m.status}
                </span>
              </div>
              <p className="mt-1 text-[12px] leading-snug text-[#B9CBC4]">{m.note}</p>
              {m.visio && (
                <p className="mt-2 inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#B0FF5B]">
                  <Video size={13} aria-hidden="true" /> Lien visio
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
