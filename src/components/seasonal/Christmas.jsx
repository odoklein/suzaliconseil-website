"use client";

/*
 * Christmas overlay (removable): navbar garland, hero snowfall, logo hat.
 * Purely decorative: client-only, aria-hidden, pointer-events none, absolutely
 * positioned, so it never changes layout, server HTML or SEO. It shows only
 * until 2 January 2027 (Paris time), checked against the visitor's clock.
 * To remove: delete this folder and the three <Xmas…/> tags (Navbar, Hero).
 */
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import "./christmas.css";

const XMAS_END = Date.parse("2027-01-02T00:00:00+01:00"); // exclusive

const noSubscribe = () => () => {};

// Server and prerendered HTML: always off. Browser: on until XMAS_END.
function useXmas() {
  return useSyncExternalStore(
    noSubscribe,
    () => Date.now() < XMAS_END,
    () => false,
  );
}

function useReducedMotion() {
  const [reduce, setReduce] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduce;
}

const BULB_COLORS = ["#E8C66A", "#C8553D", "#F3EBD3", "#6FA58A"];

export function XmasGarland() {
  const on = useXmas();
  if (!on) return null;
  const count = 28;
  return (
    <div className="xmas-garland" aria-hidden="true">
      <svg className="xmas-wire" viewBox="0 0 1000 14" preserveAspectRatio="none">
        <path
          d={Array.from({ length: count }, (_, i) => {
            const x0 = (i * 1000) / count;
            const x1 = ((i + 1) * 1000) / count;
            return `${i === 0 ? "M0,2 " : ""}Q${(x0 + x1) / 2},10 ${x1},2`;
          }).join(" ")}
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="xmas-bulb"
          style={{
            left: `${((i + 0.5) * 100) / count}%`,
            "--c": BULB_COLORS[i % BULB_COLORS.length],
            "--d": `${(i % 7) * 0.45}s`,
          }}
        />
      ))}
    </div>
  );
}

export function XmasHat() {
  const on = useXmas();
  if (!on) return null;
  return (
    <svg className="xmas-hat" viewBox="0 0 32 28" aria-hidden="true">
      <path d="M5 21 C9 9, 17 3, 27 6 C23 9, 21 14, 22 21 Z" fill="#B8432F" />
      <path d="M27 6 C25 8, 24 10, 23.5 12" fill="none" stroke="#9A3726" strokeWidth="1" />
      <rect x="3" y="19.5" width="21" height="5" rx="2.5" fill="#F6F3EA" />
      <circle cx="27.5" cy="6" r="2.8" fill="#F6F3EA" />
    </svg>
  );
}

export function XmasSnow() {
  const on = useXmas();
  const reduce = useReducedMotion();
  const ref = useRef(null);

  useEffect(() => {
    if (!on || reduce) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const n = w < 640 ? 22 : 45;
    const flakes = Array.from({ length: n }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.6 + Math.random() * 1.6,
      v: 0.15 + Math.random() * 0.35,
      p: Math.random() * Math.PI * 2,
      a: 0.25 + Math.random() * 0.35,
    }));

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.v;
        f.p += 0.01;
        f.x += Math.sin(f.p) * 0.2;
        if (f.y > h + 4) {
          f.y = -4;
          f.x = Math.random() * w;
        }
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${f.a})`;
        ctx.fill();
      }
      if (visible && !document.hidden) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(tick);
    });
    io.observe(canvas);
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (visible && !document.hidden) raf = requestAnimationFrame(tick);
    };
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", resize);
    };
  }, [on, reduce]);

  if (!on || reduce) return null;
  return <canvas ref={ref} className="xmas-snow" aria-hidden="true" />;
}
