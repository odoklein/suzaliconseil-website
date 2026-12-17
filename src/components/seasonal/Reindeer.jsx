"use client";

/*
 * Christmas Easter egg on the hero agenda (removable, with Christmas.jsx).
 * Cued by AgendaField: when the "now" line finishes the week (the pen starts
 * signing), a small reindeer hops in from the right edge of the hero, lands on
 * the top edge of the calendar, watches the signature and the greeting being
 * written, then hops away. Web Animations API, like the pen. Once per session,
 * never with reduced motion, decorative only (aria-hidden, no pointer events).
 */
import { useEffect, useRef, useState } from "react";

const XMAS_END = Date.parse("2027-01-02T00:00:00+01:00");
const SESSION_KEY = "suzali-xmas-reindeer";
const FUR = "#8B5E3C";
const FUR_DARK = "#6E4529";
const CREAM = "#E9D3AE";
const ANTLER = "#D9B77E";

const V = { transformBox: "view-box" };
const origin = (x, y) => ({ ...V, transformOrigin: `${x}px ${y}px` });

// Ballistic hop: x linear in time, y a parabola, so the easing is "linear".
const arc = (x0, x1, h, y1 = 0, n = 16) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const y = -4 * h * t * (1 - t) + y1 * t;
    return { transform: `translate(${x0 + (x1 - x0) * t}px, ${y}px)` };
  });

export function shouldPlayReindeer() {
  if (typeof window === "undefined" || Date.now() >= XMAS_END) return false;
  try {
    return !sessionStorage.getItem(SESSION_KEY);
  } catch {
    return true;
  }
}

export default function Reindeer({ cue }) {
  const [eligible] = useState(shouldPlayReindeer);
  const [done, setDone] = useState(false);
  const root = useRef(null);
  const flip = useRef(null);
  const char = useRef(null);
  const front = useRef(null);
  const back = useRef(null);
  const head = useRef(null);
  const ear = useRef(null);
  const lid = useRef(null);
  const sparks = useRef(null);

  useEffect(() => {
    if (!eligible || !cue || done) return;
    const el = root.current;
    const stage = el?.closest(".hero-stage");
    if (!el || !stage || !el.animate) return;
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {}

    let cancelled = false;
    const anim = (node, kf, opts) =>
      node.animate(kf, { fill: "forwards", ...opts }).finished;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));

    const r = el.getBoundingClientRect();
    const s = stage.getBoundingClientRect();
    const startX = Math.max(80, s.right - r.left + 12);
    const midX = Math.round(startX * 0.42);

    const squash = (dur, sx, sy) =>
      anim(char.current, [
        { transform: "scale(1,1)" },
        { transform: `scale(${sx},${sy})`, offset: 0.55 },
        { transform: "scale(1,1)" },
      ], { duration: dur, easing: "cubic-bezier(0.33, 0, 0.2, 1)" });

    const hop = (x0, x1, h, dur, y1 = 0) =>
      Promise.all([
        anim(el, arc(x0, x1, h, y1), { duration: dur, easing: "linear" }),
        anim(char.current, [
          { transform: "scale(0.94,1.08)" },
          { transform: "scale(1,1)", offset: 0.5 },
          { transform: "scale(0.97,1.04)" },
        ], { duration: dur }),
        anim(front.current, [
          { transform: "rotate(0deg)" },
          { transform: "rotate(38deg)", offset: 0.3 },
          { transform: "rotate(18deg)", offset: 0.65 },
          { transform: "rotate(-6deg)" },
        ], { duration: dur, easing: "ease-in-out" }),
        anim(back.current, [
          { transform: "rotate(0deg)" },
          { transform: "rotate(-42deg)", offset: 0.25 },
          { transform: "rotate(-12deg)", offset: 0.7 },
          { transform: "rotate(8deg)" },
        ], { duration: dur, easing: "ease-in-out" }),
        anim(head.current, [
          { transform: "rotate(0deg)" },
          { transform: "rotate(-10deg)", offset: 0.35 },
          { transform: "rotate(7deg)" },
        ], { duration: dur, easing: "ease-in-out" }),
      ]);

    const settleLegs = (dur) =>
      Promise.all([
        anim(front.current, [{ transform: "rotate(0deg)" }], { duration: dur, easing: "ease-out" }),
        anim(back.current, [{ transform: "rotate(0deg)" }], { duration: dur, easing: "ease-out" }),
        anim(head.current, [{ transform: "rotate(0deg)" }], { duration: dur, easing: "ease-out" }),
      ]);

    const blink = () =>
      anim(lid.current, [
        { transform: "scaleY(0)" },
        { transform: "scaleY(1)", offset: 0.45 },
        { transform: "scaleY(0)" },
      ], { duration: 170, easing: "ease-in-out" });

    const twitch = () =>
      anim(ear.current, [
        { transform: "rotate(0deg)" },
        { transform: "rotate(-22deg)", offset: 0.3 },
        { transform: "rotate(6deg)", offset: 0.6 },
        { transform: "rotate(0deg)" },
      ], { duration: 420, easing: "ease-in-out" });

    const sparkle = () =>
      Promise.all(
        [...sparks.current.children].map((star, i) =>
          anim(star, [
            { transform: "translate(0,0) scale(0)", opacity: 0 },
            { transform: `translate(${[-9, -3, 4, 10][i]}px, ${[-4, -9, -10, -3][i]}px) scale(1)`, opacity: 1, offset: 0.45 },
            { transform: `translate(${[-12, -4, 5, 13][i]}px, ${[-6, -13, -14, -5][i]}px) scale(0)`, opacity: 0 },
          ], { duration: 650, delay: i * 45, easing: "cubic-bezier(0.2, 0.8, 0.3, 1)" }),
        ),
      );

    (async () => {
      el.style.transform = `translate(${startX}px, 0px)`;
      el.style.visibility = "visible";
      // In: anticipation, hop, quick recoil, second hop, soft landing.
      await squash(180, 1.08, 0.88);
      if (cancelled) return;
      await hop(startX, midX, 34, 560);
      if (cancelled) return;
      await Promise.all([squash(200, 1.1, 0.86), settleLegs(200)]);
      if (cancelled) return;
      await hop(midX, 0, 26, 500);
      if (cancelled) return;
      sparkle();
      await Promise.all([squash(320, 1.12, 0.84), settleLegs(320)]);
      if (cancelled) return;

      // Watch the pen: head lowered toward the board, blinks and ear flicks.
      await anim(head.current, [{ transform: "rotate(0deg)" }, { transform: "rotate(9deg)" }], { duration: 380, easing: "ease-in-out" });
      await wait(450);
      await blink();
      await wait(500);
      await twitch();
      await wait(650);
      await anim(head.current, [{ transform: "rotate(9deg)" }, { transform: "rotate(-4deg)" }], { duration: 420, easing: "ease-in-out" });
      await Promise.all([blink(), wait(300).then(twitch)]);
      await wait(700);
      if (cancelled) return;

      // Out: turn around, crouch, one big hop off the right edge.
      await Promise.all([
        anim(flip.current, [{ transform: "scaleX(1)" }, { transform: "scaleX(-1)" }], { duration: 220, easing: "ease-in-out" }),
        anim(head.current, [{ transform: "rotate(-4deg)" }, { transform: "rotate(0deg)" }], { duration: 220 }),
      ]);
      await squash(200, 1.1, 0.86);
      if (cancelled) return;
      await hop(0, startX, 48, 720, -20);
      if (!cancelled) setDone(true);
    })().catch(() => {});

    return () => {
      cancelled = true;
      el.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    };
  }, [eligible, cue, done]);

  if (!eligible || done) return null;

  return (
    <div
      ref={root}
      className="reindeer pointer-events-none absolute bottom-full right-[6%] z-20"
      style={{ visibility: "hidden", width: "clamp(44px, 4.2vw, 64px)", marginBottom: "-2px" }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 56" width="100%" style={{ overflow: "visible", display: "block" }}>
        <g ref={flip} style={origin(34, 54)}>
          <g ref={char} style={origin(34, 54)}>
            {/* Far legs (shade) */}
            <g ref={back} style={origin(44, 37)}>
              <path d="M46 36 L47.5 51" stroke={FUR_DARK} strokeWidth="3" strokeLinecap="round" />
              <path d="M42 37 L42.5 51.5" stroke={FUR} strokeWidth="3.2" strokeLinecap="round" />
              <path d="M40.6 52.2 h3.8 v1.8 h-3.8z M45.8 51.6 h3.4 v1.8 h-3.4z" fill="#3B2617" />
            </g>
            <g ref={front} style={origin(27, 37)}>
              <path d="M30 37 L30.5 51" stroke={FUR_DARK} strokeWidth="3" strokeLinecap="round" />
              <path d="M26 37 L25.5 51.5" stroke={FUR} strokeWidth="3.2" strokeLinecap="round" />
              <path d="M23.6 52.2 h3.8 v1.8 h-3.8z M28.8 51.6 h3.4 v1.8 h-3.4z" fill="#3B2617" />
            </g>
            {/* Body */}
            <ellipse cx="51" cy="29.5" rx="3.2" ry="2.4" fill="#F3EBD3" />
            <ellipse cx="36" cy="33" rx="15.5" ry="8.6" fill={FUR} />
            <ellipse cx="35" cy="37.4" rx="10" ry="3.6" fill={CREAM} opacity="0.85" />
            {/* Neck */}
            <path d="M21 33 C21 27 20 22 19 19 L26 18 C27 23 28 27 29 30 Z" fill={FUR} />
            {/* Scarf in the brand green */}
            <path d="M18.6 24.5 C21.5 26.6 25.5 26.4 27.6 24.2 L28.4 27.4 C25.6 29.8 21.6 29.9 18.9 27.8 Z" fill="#B0FF5B" />
            <path d="M24.2 28 L23.2 33.6 L26.2 33 L26.6 28.2 Z" fill="#8FD840" />
            {/* Head */}
            <g ref={head} style={origin(23, 21)}>
              <path d="M17.5 10.5 C16.4 6.2 17.8 3.2 20.8 1.2 M18.2 6.2 C20.2 5.4 21.4 4.2 22.4 2.8" stroke={ANTLER} strokeWidth="1.5" strokeLinecap="round" fill="none" />
              <path d="M13.6 10.8 C11.8 7.2 11.6 4.4 9.6 2.4 M12 6.6 C10.4 6 9.3 5.5 8 5" stroke={ANTLER} strokeWidth="1.5" strokeLinecap="round" fill="none" />
              <g ref={ear} style={origin(20, 12.5)}>
                <ellipse cx="23.2" cy="11.6" rx="3.6" ry="1.6" transform="rotate(-24 23.2 11.6)" fill={FUR_DARK} />
              </g>
              <ellipse cx="16.4" cy="16.6" rx="6.8" ry="6" fill={FUR} />
              <ellipse cx="10.4" cy="19.6" rx="4.6" ry="3.4" fill={CREAM} />
              <circle cx="6.6" cy="19" r="1.9" fill="#C8553D" />
              <circle cx="6.1" cy="18.4" r="0.55" fill="#fff" opacity="0.8" />
              <path d="M9 22 C10 22.8 11.4 22.8 12.2 22.1" stroke={FUR_DARK} strokeWidth="0.6" strokeLinecap="round" fill="none" />
              <circle cx="14.6" cy="15.2" r="1.3" fill="#24160D" />
              <circle cx="14.2" cy="14.8" r="0.4" fill="#fff" />
              <rect ref={lid} x="13" y="13.6" width="3.2" height="3.2" rx="1.4" fill={FUR} style={{ ...origin(14.6, 13.6), transform: "scaleY(0)" }} />
            </g>
          </g>
        </g>
        {/* Landing sparkles */}
        <g ref={sparks} fill="#E8C66A">
          {[22, 30, 38, 46].map((x) => (
            <path key={x} d={`M${x} 50 l0.9 2.1 2.1 0.9 -2.1 0.9 -0.9 2.1 -0.9 -2.1 -2.1 -0.9 2.1 -0.9z`} style={{ ...origin(x, 53), opacity: 0 }} />
          ))}
        </g>
      </svg>
    </div>
  );
}
