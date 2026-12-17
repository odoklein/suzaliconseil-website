"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, X } from "lucide-react";
import Reveal from "./kit/Reveal";
import SectionHead from "./kit/SectionHead";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { localizedPath } from "@/lib/i18n/routes";
import { pick } from "@/lib/i18n/pick";

const PROBLEMS_FR = [
  "Difficulté à aligner marketing, ventes et opérations",
  "Perte de temps avec des outils dispersés",
  "Plusieurs prestataires sans cohérence",
  "Actions sans stratégie claire",
  "Énergie et budget gaspillés",
  "Communication floue et lente",
  "Décisions prises sans données fiables",
  "Difficulté à fidéliser vos clients",
];

const SOLUTIONS_FR = [
  "Des experts qui unifient stratégie, exécution et performance",
  "Un écosystème intégré : CRM, automatisation et reporting synchronisés",
  "Une seule équipe, une seule vision, des résultats mesurables",
  "Une feuille de route précise et orientée ROI",
  "Une croissance durable, pilotée par des spécialistes expérimentés",
  "Une collaboration fluide, réactive et transparente",
  "Des choix guidés par l'analyse et la performance en temps réel",
  "Des expériences clients cohérentes et durables à chaque point de contact",
];

const COPY = {
  fr: {
    problems: PROBLEMS_FR,
    solutions: SOLUTIONS_FR,
    title: (
      <>
        Une équipe qui vous comprend{" "}
        <span className="text-[#8FB5AA]">vous accompagne, et vous fait grandir.</span>
      </>
    ),
    intro:
      "Notre équipe réunit stratégie, design et technologie pour aider les entreprises à grandir plus vite et plus intelligemment.",
    cta: "Découvrir notre accompagnement",
    without: "Sans notre équipe",
    with: "Avec notre équipe",
    teamAria: "Rencontrer l'équipe Suzali Conseil",
    teamAlt: "Hichem Hammouche et deux membres de l'équipe Suzali Conseil dans les bureaux",
    offices: "Nos bureaux",
    teamName: "L'équipe Suzali Conseil",
    teamLine: "Rencontrez les personnes derrière vos campagnes",
  },
  en: {
    problems: [
      "Struggling to align marketing, sales and operations",
      "Time lost on scattered tools",
      "Several providers with no consistency",
      "Actions without a clear strategy",
      "Wasted energy and budget",
      "Unclear, slow communication",
      "Decisions made without reliable data",
      "Struggling to retain your clients",
    ],
    solutions: [
      "Experts who unify strategy, execution and performance",
      "An integrated ecosystem: CRM, automation and reporting in sync",
      "One team, one vision, measurable results",
      "A precise, ROI-driven roadmap",
      "Sustainable growth, run by experienced specialists",
      "Smooth, responsive and transparent collaboration",
      "Choices guided by analysis and real-time performance",
      "Consistent, lasting customer experiences at every touchpoint",
    ],
    title: (
      <>
        A team that understands you{" "}
        <span className="text-[#8FB5AA]">supports you, and helps you grow.</span>
      </>
    ),
    intro:
      "Our team brings together strategy, design and technology to help companies grow faster and smarter.",
    cta: "Discover how we support you",
    without: "Without our team",
    with: "With our team",
    teamAria: "Meet the Suzali Conseil team",
    teamAlt: "Hichem Hammouche and two members of the Suzali Conseil team in the office",
    offices: "Our offices",
    teamName: "The Suzali Conseil team",
    teamLine: "Meet the people behind your campaigns",
  },
};

/* One problem and its answer on the same line; the answer lights up as the
   row reaches the middle of the screen. */
function PairRow({ problem, solution }) {
  const ref = useRef(null);
  const active = useInView(ref, { once: true, margin: "0px 0px -42% 0px" });

  return (
    <li
      ref={ref}
      className="grid grid-cols-1 gap-3 border-t border-white/12 py-6 md:grid-cols-[minmax(0,1fr)_3rem_minmax(0,1.15fr)] md:items-center md:gap-6 md:py-7"
    >
      <span className="flex items-start gap-3 text-[15px] leading-snug text-[#8FA59E] md:text-base">
        <X size={16} strokeWidth={2.5} className="mt-1 shrink-0 text-[#6F8780]" aria-hidden="true" />
        {problem}
      </span>
      <span
        className={`hidden h-px w-full origin-left bg-[#B0FF5B] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:block ${
          active ? "scale-x-100" : "scale-x-0"
        }`}
        aria-hidden="true"
      />
      <span
        className={`flex items-start gap-3 text-base font-semibold leading-snug tracking-[-0.015em] transition-colors duration-700 md:text-lg ${
          active ? "text-[#F7FAF8]" : "text-[#F7FAF8]/60"
        }`}
      >
        <span
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors duration-700 ${
            active ? "bg-[#B0FF5B] text-[#0D332B]" : "bg-white/10 text-[#F7FAF8]/50"
          }`}
          aria-hidden="true"
        >
          <Check size={14} strokeWidth={3} />
        </span>
        {solution}
      </span>
    </li>
  );
}

/* Photo de l'équipe : légère inclinaison qui suit la souris, zoom doux,
   halo lumineux sous le curseur et cadre lime décalé qui glisse au survol.
   Toute la carte mène à la page Équipe. */
function TeamPhotoCard({ t, locale }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 160, damping: 18, mass: 0.6 };
  const rotateX = useSpring(useTransform(py, [0, 1], [5, -5]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-6, 6]), spring);
  const glowX = useTransform(px, (v) => `${v * 100}%`);
  const glowY = useTransform(py, (v) => `${v * 100}%`);
  const glow = useMotionTemplate`radial-gradient(420px circle at ${glowX} ${glowY}, rgba(255,255,255,0.16), transparent 60%)`;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  function onMove(e) {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  }
  function onLeave() {
    px.set(0.5);
    py.set(0.5);
  }

  return (
    <div ref={ref} className="relative [perspective:1200px]">
      {/* Cadre lime décalé derrière la photo */}
      <span
        aria-hidden="true"
        className="team-frame pointer-events-none absolute inset-0 translate-x-3 translate-y-3 rounded-[26px] border-2 border-[#B0FF5B]/70 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] md:translate-x-4 md:translate-y-4"
      />
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="group/team relative"
      >
        <Link
          href={localizedPath("/equipe", locale)}
          aria-label={t.teamAria}
          className="relative block aspect-[4/3] overflow-hidden rounded-[26px] bg-[#123F35] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] ring-1 ring-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B0FF5B]"
        >
          <motion.div className="absolute inset-[-7%]" style={reduce ? undefined : { y: drift }}>
            <Image
              src="/images/equipe-bureaux.webp"
              alt={t.teamAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 46vw"
              className="object-cover object-[50%_40%] transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/team:scale-[1.06]"
            />
          </motion.div>

          {/* Dégradé bas pour la légende + halo sous le curseur */}
          <span
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0D332B]/85 via-[#0D332B]/10 to-transparent opacity-80 transition-opacity duration-500 group-hover/team:opacity-100"
          />
          {!reduce && (
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/team:opacity-100"
              style={{ background: glow }}
            />
          )}

          {/* Pastille en haut */}
          <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-[#0D332B]/70 px-3 py-1.5 text-[12px] font-semibold text-[#F7FAF8] ring-1 ring-white/15 backdrop-blur-md md:left-5 md:top-5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B0FF5B] opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#B0FF5B]" />
            </span>
            {t.offices}
          </span>

          {/* Légende */}
          <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 md:inset-x-6 md:bottom-6">
            <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/team:-translate-y-1">
              <span className="block font-heading text-lg font-semibold tracking-[-0.02em] text-[#F7FAF8] md:text-xl">
                {t.teamName}
              </span>
              <span className="mt-0.5 block text-[13px] text-[#C9D8D3] md:text-sm">
                {t.teamLine}
              </span>
            </span>
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#B0FF5B] text-[#0D332B] shadow-[0_10px_24px_-8px_rgba(176,255,91,0.6)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/team:rotate-45 group-hover/team:scale-110">
              <ArrowUpRight size={20} strokeWidth={2.4} aria-hidden="true" />
            </span>
          </span>
        </Link>
      </motion.div>
    </div>
  );
}

const ProblemSolution = () => {
  const locale = useLocale();
  const t = pick(COPY, locale);
  return (
    <section className="overflow-x-clip bg-[#0D332B] py-24 text-[#F7FAF8] md:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHead
              tone="ink"
              title={t.title}
              intro={t.intro}
            />
            <Reveal delay={220} className="mt-9">
              <Link
                href={localizedPath("/services/commercial", locale)}
                className="group inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold tracking-[-0.01em] text-[#F7FAF8] transition-colors duration-300 hover:border-[#B0FF5B] hover:bg-white/5"
              >
                {t.cta}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>

          <Reveal variant="focus" delay={120} className="lg:col-span-6">
            <TeamPhotoCard t={t} locale={locale} />
          </Reveal>
        </div>

        <div className="mt-20 md:mt-28">
          <div className="hidden grid-cols-[minmax(0,1fr)_3rem_minmax(0,1.15fr)] gap-6 pb-5 md:grid">
            <h3 className="font-heading text-xl font-semibold tracking-[-0.03em] text-[#8FA59E]">
              {t.without}
            </h3>
            <span />
            <h3 className="font-heading text-xl font-semibold tracking-[-0.03em] text-[#B0FF5B]">
              {t.with}
            </h3>
          </div>
          <h3 className="pb-4 font-heading text-xl font-semibold tracking-[-0.03em] md:hidden">
            <span className="text-[#8FA59E]">{t.without}</span>
            <span className="text-[#F7FAF8]/40"> / </span>
            <span className="text-[#B0FF5B]">{t.with}</span>
          </h3>
          <ul className="border-b border-white/12">
            {t.problems.map((problem, i) => (
              <PairRow key={problem} problem={problem} solution={t.solutions[i]} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;
