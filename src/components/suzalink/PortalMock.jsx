"use client";

import { useId, useState } from "react";
import { Calendar, Phone, Users, Video } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pick } from "@/lib/i18n/pick";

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

/* chip-status steps: 0 Contacté (grey) → 1 Qualifié (green) → 2 RDV planifié (lime). */
const COPY = {
  fr: {
    counters: [
      { label: "Contacts contactés par le SDR", value: "248", icon: Users },
      { label: "En attente (contactés)", value: "31", sub: "RDV à planifier", icon: Phone },
      { label: "RDV planifiés", value: "12", icon: Calendar, signal: true },
      { label: "Rendez-vous cette semaine", value: "4", icon: Calendar },
    ],
    contacts: [
      { who: "Directrice financière", where: "ETI industrielle · Lyon", status: "RDV planifié", step: 2, when: "Aujourd'hui" },
      { who: "Directeur commercial", where: "Éditeur SaaS · Paris", status: "Qualifié", step: 1, when: "Aujourd'hui" },
      { who: "Gérant", where: "PME logistique · Lille", status: "Contacté", step: 0, when: "Hier" },
      { who: "DRH", where: "Groupe de services · Nantes", status: "RDV planifié", step: 2, when: "Hier" },
      { who: "Responsable achats", where: "Industrie · Bordeaux", status: "Contacté", step: 0, when: "Lun." },
    ],
    meetings: [
      { day: "JEU.", time: "10:00", title: "Découverte · Directrice financière, ETI industrielle", status: "Planifié", step: 2, note: "Budget validé, décision au T1. Compte rendu d'appel joint.", visio: true },
      { day: "VEN.", time: "14:30", title: "Découverte · DRH, groupe de services", status: "Planifié", step: 2, note: "Souhaite une démo pour 3 sites.", visio: true },
      { day: "MAR.", time: "11:00", title: "Découverte · Directeur général, PME tech", status: "Terminé", step: 1, note: "Proposition envoyée par votre commercial." },
      { day: "LUN.", time: "16:00", title: "Découverte · Gérant, négoce", status: "Absent", step: 0, note: "Nouveau créneau proposé par l'équipe." },
    ],
    tabs: [
      { id: "dashboard", label: "Tableau de bord" },
      { id: "contacts", label: "Contacts" },
      { id: "meetings", label: "Rendez-vous" },
    ],
    area: "· Espace client",
    live: "Mis à jour en continu",
    tabsLabel: "Vues de l'espace client",
    caption: "Interface de l'espace client SuzaLink · données d'illustration",
    week: "Votre campagne, cette semaine",
    called: "Contacts appelés par l'équipe",
    filter: "Filtrer : tous les statuts",
    meetingsTitle: "Rendez-vous à venir et passés",
    visio: " Lien visio",
  },
  en: {
    counters: [
      { label: "Contacts reached by the SDR", value: "248", icon: Users },
      { label: "Pending (contacted)", value: "31", sub: "Meetings to schedule", icon: Phone },
      { label: "Meetings booked", value: "12", icon: Calendar, signal: true },
      { label: "Meetings this week", value: "4", icon: Calendar },
    ],
    contacts: [
      { who: "Finance Director", where: "Mid-sized industrial company · Lyon", status: "Meeting booked", step: 2, when: "Today" },
      { who: "Sales Director", where: "SaaS publisher · Paris", status: "Qualified", step: 1, when: "Today" },
      { who: "Managing Director", where: "Logistics SME · Lille", status: "Contacted", step: 0, when: "Yesterday" },
      { who: "HR Director", where: "Services group · Nantes", status: "Meeting booked", step: 2, when: "Yesterday" },
      { who: "Purchasing Manager", where: "Manufacturing · Bordeaux", status: "Contacted", step: 0, when: "Mon." },
    ],
    meetings: [
      { day: "THU.", time: "10:00", title: "Discovery · Finance Director, mid-sized industrial company", status: "Scheduled", step: 2, note: "Budget approved, decision in Q1. Call report attached.", visio: true },
      { day: "FRI.", time: "14:30", title: "Discovery · HR Director, services group", status: "Scheduled", step: 2, note: "Wants a demo for 3 sites.", visio: true },
      { day: "TUE.", time: "11:00", title: "Discovery · CEO, tech SME", status: "Completed", step: 1, note: "Proposal sent by your sales rep." },
      { day: "MON.", time: "16:00", title: "Discovery · Managing Director, trading company", status: "No-show", step: 0, note: "New slot offered by the team." },
    ],
    tabs: [
      { id: "dashboard", label: "Dashboard" },
      { id: "contacts", label: "Contacts" },
      { id: "meetings", label: "Meetings" },
    ],
    area: "· Client area",
    live: "Continuously updated",
    tabsLabel: "Client area views",
    caption: "SuzaLink client area interface · illustrative data",
    week: "Your campaign, this week",
    called: "Contacts called by the team",
    filter: "Filter: all statuses",
    meetingsTitle: "Upcoming and past meetings",
    visio: " Video link",
  },
};

export default function PortalMock({ className = "", initialTab = "dashboard" }) {
  const [tab, setTab] = useState(initialTab);
  const uid = useId();
  const copy = pick(COPY, useLocale());

  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-[22px] bg-[#0D332B] text-[#F7FAF8] shadow-[0_50px_90px_-40px_rgba(13,51,43,0.65)] ring-1 ring-white/5">
        {/* Window bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4 md:px-6">
          <p className="font-heading text-[15px] font-semibold tracking-[-0.02em]">
            SuzaLink <span className="font-normal text-[#B9CBC4]">{copy.area}</span>
          </p>
          <span className="font-mono text-[11px] text-[#B9CBC4]">{copy.live}</span>
        </div>

        {/* Tabs */}
        <div role="tablist" aria-label={copy.tabsLabel} className="flex gap-1 border-b border-white/10 px-3 pt-2 md:px-4">
          {copy.tabs.map((t) => {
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
          {tab === "dashboard" && <Dashboard copy={copy} />}
          {tab === "contacts" && <Contacts copy={copy} />}
          {tab === "meetings" && <Meetings copy={copy} />}
        </div>
      </div>
      <figcaption className="mt-3 font-mono text-[12px] text-[#4E605B]">
        {copy.caption}
      </figcaption>
    </figure>
  );
}

function Dashboard({ copy }) {
  return (
    <div>
      <p className="mb-4 text-[13px] text-[#B9CBC4]">{copy.week}</p>
      <ul className="grid grid-cols-2 gap-3">
        {copy.counters.map(({ label, value, sub, icon: Icon, signal }) => (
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

function Contacts({ copy }) {
  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[13px] text-[#B9CBC4]">{copy.called}</p>
        <span className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] text-[#B9CBC4]">
          {copy.filter}
        </span>
      </div>
      <ul className="divide-y divide-white/10">
        {copy.contacts.map((c) => (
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

function Meetings({ copy }) {
  return (
    <div>
      <p className="mb-3 text-[13px] text-[#B9CBC4]">{copy.meetingsTitle}</p>
      <ul className="space-y-2">
        {copy.meetings.map((m) => (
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
                  <Video size={13} aria-hidden="true" />{copy.visio}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
