"use client";

import { useInView } from "framer-motion";
import { useLayoutEffect, useRef, useState } from "react";
import useSafeReducedMotion from "../../lib/useSafeReducedMotion";
import useHolidaySeason from "../../lib/useHolidaySeason";
import { GREETINGS } from "./holiday-greeting";
import Reindeer from "../seasonal/Reindeer";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { pick } from "@/lib/i18n/pick";

/*
 * AgendaField - the hero's visual. The week is drawn straight onto the ink in
 * hairlines (no window, no panel), and a "now" line sweeps across it, booking
 * each meeting as it passes; once the week is full, the DG meeting is ticked
 * and its contract signed. The whole timeline is CSS (see "Hero agenda" in
 * globals.css): React only starts it and counts the bookings as they land.
 * Roles only, never company names. Each card also carries a prospect name
 * kept private under blur and grain: it is a placeholder (not a real person),
 * held in a data attribute so it is never page text. No caption since
 * 2026-12-17 (owner's decision).
 *
 * Holiday season (see lib/holiday-season.js): the board shows the first week
 * of January, fairy lights are strung over the week as the line passes, each
 * booked meeting is tied with a red ribbon, and once the contract is signed
 * the pen writes "Bonnes fêtes". Same layout, so switching the season on or
 * off never moves anything.
 */
// Where each meeting sits in the week; its labels come from COPY (same order).
const MEETING_SLOTS = [
  { day: 0, slot: 4 },
  { day: 0, slot: 1 },
  { day: 1, slot: 0 },
  { day: 1, slot: 3 },
  { day: 2, slot: 1 },
  { day: 3, slot: 2 },
  { day: 3, slot: 5 },
  { day: 4, slot: 3 },
];
// Placeholder "names": letters shaped like names, unreadable once blurred,
// and deliberately not real people (same order as MEETING_SLOTS).
const PRIVATE_NAMES = [
  "Ahlèbe Kordtak",
  "Kmilde Hovart",
  "Lhéa Tobrikal",
  "Fadel Kohltbe",
  "Bertlie Ahmdo",
  "Thibk Lodafie",
  "Hkla Bertodh",
  "Dofil Takbhe",
];
const DAY_COUNT = 5;
const SLOT_COUNT = 6;

const COPY = {
  fr: {
    days: ["Lun", "Mar", "Mer", "Jeu", "Ven"],
    slots: ["9h", "10h", "11h", "14h", "15h", "16h"],
    roles: [
      { role: "DG", short: "DG" },
      { role: "Fondatrice", short: "Fond." },
      { role: "Dir. commercial", short: "Dir.co" },
      { role: "Dir. marketing", short: "Mkt" },
      { role: "DRH", short: "DRH" },
      { role: "DAF", short: "DAF" },
      { role: "Gérant", short: "Gér." },
      { role: "Dir. achats", short: "Achats" },
    ],
    booked: "rendez-vous qualifiés planifiés cette semaine",
    contract: "Contrat signé avec le DG",
    signed: "Signé · ",
    friday: "Ven.",
    holidayDays: ["Lun 4", "Mar 5", "Mer 6", "Jeu 7", "Ven 8"],
    holidayBooked: "rendez-vous qualifiés planifiés pour la rentrée",
  },
  en: {
    days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    slots: ["9am", "10am", "11am", "2pm", "3pm", "4pm"],
    roles: [
      { role: "CEO", short: "CEO" },
      { role: "Founder", short: "Fdr." },
      { role: "Sales Dir.", short: "Sales" },
      { role: "Marketing Dir.", short: "Mkt" },
      { role: "HR Dir.", short: "HR" },
      { role: "CFO", short: "CFO" },
      { role: "Managing Dir.", short: "MD" },
      { role: "Purchasing Dir.", short: "Purch." },
    ],
    booked: "qualified meetings booked this week",
    contract: "Contract signed with the CEO",
    signed: "Signed · ",
    friday: "Fri.",
    holidayDays: ["Mon 4", "Tue 5", "Wed 6", "Thu 7", "Fri 8"],
    holidayBooked: "qualified meetings set for January",
  },
};

// Where the sweep is (0 → 1 across the week) when each meeting gets booked.
const bookedAt = ({ day, slot }) => (day + 0.2 + (slot / SLOT_COUNT) * 0.6) / DAY_COUNT;

// The sweep is linear: it is time passing, so each booking lands exactly when
// the line crosses it.
const START_MS = 400;
const SWEEP_MS = 2200;
const TIMELINE = {
  "--start": `${START_MS}ms`,
  "--sweep": `${SWEEP_MS}ms`,
  "--end": `${START_MS + SWEEP_MS}ms`,
};

// A hand-written signature and its underline (viewBox 0 0 140 44).
const SIGNATURE =
  "M8 30 C6 18 12 8 18 10 C24 12 16 30 22 32 C26 33 28 20 32 14 C34 26 34 31 38 30 C42 29 44 20 46 18 C46 26 48 31 52 29 C56 27 56 20 60 20 C64 20 62 30 67 29 C72 28 74 16 78 8 C76 18 74 28 80 29 C86 30 88 20 92 21 C96 22 92 29 97 29 C103 29 108 18 114 17 C120 16 118 26 124 24 C128 23 131 19 134 16";
const FLOURISH = "M12 38 C45 33 90 33 132 30";
// Underline for the cursive greeting (greeting viewBox, 56 high).
const FESTIVE_FLOURISH = "M6 52 C80 48 160 47 236 43";
const SIGN_DELAY_MS = 350; // after the sweep, the check lands first
const SIGN_MS = 1100;
const FLOURISH_MS = 260;
const GREET_DELAY_MS = 250; // after the underline, the pen lifts and moves on
const GREET_MS = 1800;

// Fairy lights: the wire sags once per day (viewBox 0 0 100 16, y in px) and
// each bulb hangs where the curve passes, lit when the "now" line reaches it.
const GARLAND_SAG = 7;
const GARLAND_WIRE =
  "M0 0 " +
  Array.from({ length: DAY_COUNT }, (_, i) => {
    const w = 100 / DAY_COUNT;
    return `Q${(i + 0.5) * w} ${2 * GARLAND_SAG} ${(i + 1) * w} 0`;
  }).join(" ");
const GARLAND_BULBS = Array.from({ length: DAY_COUNT }, (_, day) =>
  [0.22, 0.5, 0.78].map((t) => ({
    x: (day + t) / DAY_COUNT,
    y: 4 * GARLAND_SAG * t * (1 - t),
  })),
).flat();

// Reveals a path along its real length while the nib rides its tip.
function penWrite(path, nib, { duration, delay, easing }) {
  const len = path.getTotalLength();
  const stroke = path.animate(
    [
      { strokeDasharray: `${len} ${len}`, strokeDashoffset: len },
      { strokeDasharray: `${len} ${len}`, strokeDashoffset: 0 },
    ],
    { duration, delay, easing, fill: "both" },
  );
  let frame;
  const follow = () => {
    const p = stroke.effect.getComputedTiming().progress;
    const writing = p !== null && p > 0 && p < 1;
    if (writing) {
      const pt = path.getPointAtLength(p * len);
      nib.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
    }
    nib.style.opacity = writing ? "1" : "0";
    frame = requestAnimationFrame(follow);
  };
  frame = requestAnimationFrame(follow);
  return {
    stroke,
    stop() {
      cancelAnimationFrame(frame);
      nib.style.opacity = "0";
    },
  };
}

export default function AgendaField({ festive: festiveFromServer = false }) {
  const locale = useLocale();
  const t = pick(COPY, locale);
  const festive = useHolidaySeason(festiveFromServer);
  const greeting = pick(GREETINGS, locale);
  const DAYS = festive ? t.holidayDays : t.days;
  const SLOTS = t.slots;
  const MEETINGS = MEETING_SLOTS.map((m, i) => ({ ...t.roles[i], ...m, name: PRIVATE_NAMES[i] }));
  // The meeting that ends in a signed contract.
  const DEAL = MEETINGS[0];
  const ref = useRef(null);
  const signRef = useRef(null);
  const flourishRef = useRef(null);
  const nibRef = useRef(null);
  const greetRef = useRef(null);
  const greetNibRef = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduceMotion = useSafeReducedMotion();
  const [count, setCount] = useState(0);
  // idle → signing (the pen is writing) → signed
  const [ink, setInk] = useState("idle");

  // Reduced motion shows the finished week, and the contract, straight away.
  const play = inView && !reduceMotion;
  const shown = play || reduceMotion;
  const booked = reduceMotion ? MEETINGS.length : count;
  const signed = reduceMotion || ink === "signed";

  // A booking counts the moment its slot starts painting, not on a timer.
  const onBook = (e) => {
    if (e.target === e.currentTarget) setCount((c) => c + 1);
  };
  // The signature waits for the week to be full, whatever the frame rate.
  const onSweepEnd = (e) => {
    if (e.target === e.currentTarget) setInk("signing");
  };

  // The pen writes the signature: the stroke is revealed along its real
  // length and a nib rides its tip, then the underline is struck.
  useLayoutEffect(() => {
    if (ink !== "signing") return;
    const sign = signRef.current;
    const flourish = flourishRef.current;
    const nib = nibRef.current;
    if (!sign || !flourish || !nib || !sign.animate) {
      setInk("signed");
      return;
    }
    const pen = penWrite(sign, nib, {
      duration: festive ? GREET_MS : SIGN_MS,
      delay: SIGN_DELAY_MS,
      easing: "cubic-bezier(0.65, 0, 0.35, 1)",
    });
    const stroke = pen.stroke;
    // The underline is struck without the pen.
    const flen = flourish.getTotalLength();
    const underline = flourish.animate(
      [
        { strokeDasharray: `${flen} ${flen}`, strokeDashoffset: flen },
        { strokeDasharray: `${flen} ${flen}`, strokeDashoffset: 0 },
      ],
      {
        duration: FLOURISH_MS,
        delay: SIGN_DELAY_MS + (festive ? GREET_MS : SIGN_MS) - 60,
        easing: "cubic-bezier(0.23, 1, 0.32, 1)",
        fill: "both",
      },
    );

    let cancelled = false;
    Promise.all([stroke.finished, underline.finished])
      .then(() => !cancelled && setInk("signed"))
      .catch(() => {});
    return () => {
      cancelled = true;
      pen.stop();
      // Once signed, dropping the animations leaves the full stroke in place.
      stroke.cancel();
      underline.cancel();
    };
  }, [ink, festive]);

  // Holiday season: once the contract is signed, the pen writes the greeting.
  const greetShown = festive && (reduceMotion || (play && ink === "signed"));
  useLayoutEffect(() => {
    if (!festive || !play || ink !== "signed") return;
    const path = greetRef.current;
    const nib = greetNibRef.current;
    if (!path || !nib || !path.animate) return;
    const pen = penWrite(path, nib, {
      duration: GREET_MS,
      delay: GREET_DELAY_MS,
      easing: "cubic-bezier(0.45, 0, 0.55, 1)",
    });
    pen.stroke.finished.then(pen.stop).catch(() => {});
    return () => {
      pen.stop();
      pen.stroke.cancel();
    };
  }, [festive, play, ink]);

  return (
    <figure ref={ref} className={`relative w-full ${play ? "agenda-play" : ""}`} style={TIMELINE}>
      {/* Christmas Easter egg: arrives as the pen starts signing. */}
      {festive && play && <Reindeer cue={ink !== "idle"} />}
      {/* Holiday season: fairy lights strung over the five days. Rendered
          once the timeline runs, so the static HTML never flashes them lit. */}
      {festive && shown && (
        <div
          className="garland pointer-events-none absolute right-0 top-[-1.15rem] h-4"
          style={{ left: "calc(2.6rem + 0.5rem)" }}
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 100 16"
            preserveAspectRatio="none"
            className="garland-wire absolute inset-0 h-full w-full overflow-visible"
          >
            <path
              d={GARLAND_WIRE}
              fill="none"
              stroke="#F7FAF8"
              strokeOpacity="0.28"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {GARLAND_BULBS.map((b, i) => (
            <span
              key={i}
              className={i % 2 ? "garland-bulb is-red" : "garland-bulb"}
              style={{
                left: `${b.x * 100}%`,
                top: `${b.y}px`,
                "--at": `${Math.round(START_MS + b.x * SWEEP_MS)}ms`,
                "--tw": `${((i * 7) % 11) * 230}ms`,
              }}
            />
          ))}
        </div>
      )}
      <div className="agenda-field relative">
        <div
          className="grid gap-1.5 sm:gap-2"
          style={{
            gridTemplateColumns: "2.6rem repeat(5, minmax(0, 1fr))",
            gridTemplateRows: `1.75rem repeat(${SLOTS.length}, var(--agenda-row))`,
          }}
        >
          {DAYS.map((d, c) => (
            <div
              key={d}
              className="self-center font-mono text-[11px] uppercase tracking-[0.08em] text-[#B9CBC4]"
              style={{ gridColumn: c + 2, gridRow: 1 }}
            >
              {d}
            </div>
          ))}
          {SLOTS.map((s, r) => (
            <div
              key={s}
              className="self-start pt-1 font-mono text-[11px] text-[#B9CBC4]/80"
              style={{ gridColumn: 1, gridRow: r + 2 }}
            >
              {s}
            </div>
          ))}
          {SLOTS.map((_, r) =>
            DAYS.map((__, c) => (
              <div
                key={`${r}-${c}`}
                className="slot-in rounded-[10px] border border-[#F7FAF8]/[0.09]"
                style={{
                  gridColumn: c + 2,
                  gridRow: r + 2,
                  "--slot-delay": `${120 + (r + c) * 24}ms`,
                }}
              />
            )),
          )}

          {shown &&
            MEETINGS.map((m) => (
              <div
                key={m.role}
                onAnimationStart={onBook}
                className={`agenda-booked relative z-10 flex min-w-0 flex-col justify-between overflow-hidden rounded-[10px] bg-[#B0FF5B] px-2 py-1.5 text-[#0D332B] ${festive ? "sm:pr-4" : ""}`}
                style={{
                  gridColumn: m.day + 2,
                  gridRow: m.slot + 2,
                  "--at": `${Math.round(START_MS + bookedAt(m) * SWEEP_MS)}ms`,
                }}
              >
                <span className="agenda-label truncate text-[11px] font-semibold leading-tight sm:text-xs" title={m.role}>
                  <span className="sm:hidden">{m.short}</span>
                  <span className="hidden sm:inline">{m.role}</span>
                </span>
                {/* The prospect's name, kept private. */}
                <span className="agenda-label agenda-name" data-name={m.name} aria-hidden="true" />
                <span className="agenda-label hidden font-mono text-[10px] leading-none text-[#1A4D43] sm:block">
                  {SLOTS[m.slot]}
                </span>
                {/* Holiday season: the meeting is tied with a ribbon. */}
                {festive && (
                  <span className="agenda-ribbon" aria-hidden="true">
                    <span className="agenda-ribbon-band" />
                    <svg viewBox="0 0 16 10" className="agenda-bow">
                      <path d="M8 4C5.2 0.4 1.2 0.2 1.4 3c0.2 2.9 4.2 2.6 6.6 1Z" />
                      <path d="M8 4c2.8-3.6 6.8-3.8 6.6-1-0.2 2.9-4.2 2.6-6.6 1Z" />
                      <path d="M7.3 4.6 5.6 9.4M8.7 4.6l1.7 4.8" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                      <circle cx="8" cy="4.1" r="1.7" />
                    </svg>
                  </span>
                )}
                {m === DEAL && (
                  <svg
                    viewBox="0 0 12 12"
                    className={`absolute h-3 w-3 ${festive ? "bottom-1.5 right-2.5 sm:right-[18px]" : "right-1.5 top-1.5"}`}
                    aria-hidden="true"
                  >
                    <path
                      className="agenda-check"
                      d="M2 6.4 4.8 9 10 3"
                      pathLength="1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
            ))}
        </div>

        {/* The "now" line, sweeping the five days. */}
        {play && (
          <div
            className="pointer-events-none absolute bottom-0 right-0 top-[1.75rem] z-20"
            style={{ left: "calc(2.6rem + 0.5rem)" }}
            aria-hidden="true"
          >
            <div className="agenda-sweep absolute inset-0" onAnimationEnd={onSweepEnd}>
              <div className="agenda-now absolute inset-y-0 left-0 w-px" />
            </div>
          </div>
        )}
      </div>

      <div className="mt-7 flex items-end justify-between gap-4 border-t border-[#F7FAF8]/10 pt-5 sm:gap-6">
        <div className="flex items-end gap-3 text-[#F7FAF8]">
          {/* Each new figure rolls up into a fixed window, so nothing shifts.
              shrink-0: as a clipped flex item it could otherwise be squeezed
              under the label on phones (the "8" was cut to 12px at 390px). */}
          <span className="inline-block h-[1em] shrink-0 overflow-hidden font-heading text-[clamp(2.6rem,4vw,3.6rem)] font-semibold leading-none tracking-[-0.05em] tabular-nums">
            <span key={booked} className="count-roll block">
              {booked}
            </span>
          </span>
          <span className="max-w-[12rem] text-sm leading-snug text-[#CFDDD7]">
            {festive ? t.holidayBooked : t.booked}
          </span>
        </div>

        {/* The contract line. Its space is always reserved, so nothing shifts
            when the signature arrives. */}
        <div className="w-[8.5rem] shrink-0 sm:w-[10.5rem]" role="img" aria-label={t.contract}>
          <svg
            viewBox={festive ? greeting.viewBox : "0 0 140 44"}
            className={`h-10 w-full overflow-visible text-[#B0FF5B] sm:h-11 ${reduceMotion || ink !== "idle" ? "" : "opacity-0"}`}
            aria-hidden="true"
          >
            {/* Holiday season: the signature is the cursive greeting. */}
            <path
              ref={signRef}
              d={festive ? greeting.d : SIGNATURE}
              fill="none"
              stroke="currentColor"
              strokeWidth={festive ? 3.4 : 1.8}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              ref={flourishRef}
              d={festive ? FESTIVE_FLOURISH : FLOURISH}
              fill="none"
              stroke="currentColor"
              strokeOpacity="0.55"
              strokeWidth={festive ? 2.4 : 1.3}
              strokeLinecap="round"
            />
            {/* The pen: a bright tip with a soft halo, riding the stroke. */}
            <g ref={nibRef} style={{ opacity: 0 }}>
              <circle r={festive ? 9 : 5.5} fill="currentColor" opacity="0.2" />
              <circle r={festive ? 3.6 : 2.1} fill="#F7FAF8" />
            </g>
          </svg>
          <div className="flex justify-between border-t border-[#F7FAF8]/15 pt-1.5 font-mono text-[10px] uppercase tracking-[0.1em] text-[#B9CBC4]">
            <span className={signed ? "agenda-signed" : "opacity-0"}>{t.signed}{DEAL.short}</span>
            <span className={signed ? "agenda-signed" : "opacity-0"}>{t.friday}</span>
          </div>
        </div>
      </div>
      {/* Holiday season: the pen moves on and writes the greeting under the
          count. It hangs below the figure from a zero-height anchor, so
          switching the season never changes the layout. */}
      {/* Since the signature itself writes the greeting, the second one under
          the count is off (kept for reference until the season code goes). */}
      {false && festive && (
        <div className="relative h-0">
          <svg
            viewBox={greeting.viewBox}
            className={`absolute left-0 top-3 h-6 w-auto overflow-visible text-[#F7FAF8] lg:top-[18px] lg:h-8 ${greetShown ? "" : "opacity-0"}`}
            role="img"
            aria-label={greeting.text}
          >
            <path
              ref={greetRef}
              d={greeting.d}
              fill="none"
              stroke="currentColor"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <g ref={greetNibRef} style={{ opacity: 0 }}>
              <circle r="11" fill="currentColor" opacity="0.18" />
              <circle r="4.2" fill="currentColor" />
            </g>
          </svg>
        </div>
      )}
    </figure>
  );
}
