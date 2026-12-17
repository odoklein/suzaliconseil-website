"use client";

import { useState } from "react";
import Image from "next/image";
import { Linkedin } from "lucide-react";
import { PageHero, ClosingCta, SectionHead, Reveal } from "../kit";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { localizedPath } from "@/lib/i18n/routes";
import { pick } from "@/lib/i18n/pick";

/**
 * Pôles de l'équipe.
 * Les membres sans nom propre sont décrits par leur fonction :
 * remplacer `name` par le nom réel dès qu'il est communicable,
 * la ligne du registre s'adapte automatiquement.
 */
const POLES = [
  {
    id: "direction",
    label: "Équipe de Direction",
    filterLabel: "Direction",
    tagline:
      "La direction de Suzali Conseil définit la stratégie de l'entreprise, pilote l'excellence opérationnelle et veille à la réussite des projets ainsi qu'à la satisfaction durable de nos clients.",
    members: [
      {
        name: "Hichem Hammouche",
        role: "Président-Directeur Général (CEO) & Fondateur",
        focus: ["Vision stratégique", "Innovation", "Développement"],
        description:
          "Définit la vision de l'entreprise, pilote sa stratégie de croissance et développe les partenariats clés. Il veille à l'innovation, à la qualité des services et au développement durable de Suzali Conseil.",
        linkedin: "https://www.linkedin.com/in/hichem-hammouche-ba957238/",
        // Même photo que le hero de /services/prospection-commerciale-externalisee.
        photo: {
          src: "/images/manager-prospection-externalisee.webp",
          alt: "Hichem Hammouche, président-fondateur de Suzali Conseil, dans les bureaux de l'agence",
          position: "center 22%",
        },
      },
      {
        name: "Direction des Opérations",
        role: "Excellence Opérationnelle & Pilotage des Projets",
        description:
          "Supervise l'ensemble des opérations afin de garantir le respect des délais, la qualité des livrables et la coordination des équipes. Assure l'amélioration continue des processus et la satisfaction des clients.",
        linkedin: null,
      },
    ],
  },
  {
    id: "tech",
    label: "Pôle Technologie",
    tagline:
      "Développement, automatisation et design des outils qui soutiennent votre croissance.",
    members: [
      {
        name: "Odo Klein",
        role: "Applications & Plateformes",
        description: "Sites, e-commerce et développement de SuzaLink CRM.",
        linkedin: null,
        // His photo is the large cell that opens the "L'équipe au travail" grid; not repeated here.
      },
      {
        name: "Ingénieur Automatisation",
        role: "Intégrations & Data",
        description: "API, workflows et synchronisation de vos outils.",
        linkedin: null,
      },
      {
        name: "Designer Produit",
        role: "UI & Expérience",
        description: "Design system, interfaces et parcours de conversion.",
        linkedin: null,
      },
    ],
  },
  {
    id: "sales",
    label: "Pôle Commercial",
    tagline:
      "Prospection, qualification et suivi des comptes, de la première prise de contact à la fidélisation.",
    members: [
      {
        name: "Business Developer",
        role: "Prospection & Acquisition",
        description: "Ciblage, outbound multicanal et ouverture de comptes.",
        linkedin: null,
      },
      {
        name: "Chargé de Qualification",
        role: "Leads & Rendez-vous",
        description: "Qualification des leads et prise de rendez-vous.",
        linkedin: null,
      },
      {
        name: "Account Manager",
        role: "Suivi & Fidélisation",
        description: "Relation client, reporting et développement du compte.",
        linkedin: null,
      },
    ],
  },
];

/* English roster: same people, same order; person names unchanged, job titles translated. */
const POLES_EN = [
  {
    id: "direction",
    label: "Management Team",
    filterLabel: "Management",
    tagline:
      "Suzali Conseil's management defines the company's strategy, drives operational excellence and ensures the success of projects as well as the lasting satisfaction of our clients.",
    members: [
      {
        name: "Hichem Hammouche",
        role: "Chairman and Chief Executive Officer (CEO) & Founder",
        focus: ["Strategic vision", "Innovation", "Development"],
        description:
          "Defines the company's vision, drives its growth strategy and develops key partnerships. He ensures innovation, service quality and the sustainable development of Suzali Conseil.",
        linkedin: "https://www.linkedin.com/in/hichem-hammouche-ba957238/",
        photo: {
          src: "/images/manager-prospection-externalisee.webp",
          alt: "Hichem Hammouche, founding president of Suzali Conseil, in the agency's offices",
          position: "center 22%",
        },
      },
      {
        name: "Operations Management",
        role: "Operational Excellence & Project Management",
        description:
          "Oversees all operations to ensure deadlines are met, deliverables meet quality standards and teams are coordinated. Ensures continuous process improvement and client satisfaction.",
        linkedin: null,
      },
    ],
  },
  {
    id: "tech",
    label: "Technology Team",
    tagline:
      "Development, automation and design of the tools that support your growth.",
    members: [
      {
        name: "Odo Klein",
        role: "Applications & Platforms",
        description: "Websites, e-commerce and development of SuzaLink CRM.",
        linkedin: null,
      },
      {
        name: "Automation Engineer",
        role: "Integrations & Data",
        description: "APIs, workflows and synchronization of your tools.",
        linkedin: null,
      },
      {
        name: "Product Designer",
        role: "UI & Experience",
        description: "Design system, interfaces and conversion journeys.",
        linkedin: null,
      },
    ],
  },
  {
    id: "sales",
    label: "Sales Team",
    tagline:
      "Prospecting, qualification and account management, from first contact to client retention.",
    members: [
      {
        name: "Business Developer",
        role: "Prospecting & Acquisition",
        description: "Targeting, multichannel outbound and account opening.",
        linkedin: null,
      },
      {
        name: "Qualification Specialist",
        role: "Leads & Meetings",
        description: "Lead qualification and appointment setting.",
        linkedin: null,
      },
      {
        name: "Account Manager",
        role: "Follow-up & Retention",
        description: "Client relationship, reporting and account development.",
        linkedin: null,
      },
    ],
  },
];

const filtersFor = (poles, allLabel) => [
  { id: "all", label: allLabel },
  ...poles.map((p) => ({ id: p.id, label: p.filterLabel ?? p.label })),
];

// Activity since 1998 (owner, 2026-12-10), but the current legal structure was
// registered on 08/10/2025. On 2026-12-15 the owner chose to state cumulative
// experience instead of a founding year, so a Pappers check never contradicts it.
const STATS = [
  { value: "25", suffix: "+ ans", label: "D'expérience cumulée" },
  { value: "2", suffix: "", label: "Pôles, commercial et digital" },
  { value: "4", suffix: "", label: "Canaux : téléphone, email, SMS, LinkedIn" },
];

/*
 * Photos of the team at work (portraits 3:4, public/images/equipe/).
 * No names: alt texts describe the scene only; an optional label names the role, never a person.
 */
const TEAM_PHOTOS = [
  { src: "/images/equipe/equipe-1-v5.webp", alt: "Membre de l'équipe commerciale au clavier, casque autour du cou, carnet de notes sur le bureau", label: "Prospection" },
  { src: "/images/equipe/equipe-2-v3.webp", alt: "Membre de l'équipe commerciale concentré sur son écran pendant un appel" },
  { src: "/images/equipe/equipe-3-v2.webp", alt: "Membre de l'équipe commerciale en appel sur son ordinateur portable" },
  { src: "/images/equipe/equipe-4-v2.webp", alt: "Membre de l'équipe commerciale prenant des notes pendant un appel" },
  { src: "/images/equipe/equipe-5-v3.webp", alt: "Membre de l'équipe commerciale en appel, casque micro, relisant un fichier de prospection à son poste", label: "Qualification" },
  { src: "/images/equipe/equipe-6-v3.webp", alt: "Membre de l'équipe commerciale souriant à son poste de travail, casque autour du cou", label: "Prise de RDV" },
  { src: "/images/equipe/equipe-7-v3.webp", alt: "Membre de l'équipe commerciale en appel, lunettes et casque, au clavier" },
];

/* The developer gets the large 2×2 cell that opens the grid. */
const DEVELOPER_PHOTO = {
  src: "/images/equipe/developpeur.webp",
  alt: "Développeur de l'équipe technique codant sur son ordinateur, casque autour du cou",
};

const STATS_EN = [
  { value: "25", suffix: "+ years", label: "Of combined experience" },
  { value: "2", suffix: "", label: "Teams, sales and digital" },
  { value: "4", suffix: "", label: "Channels: phone, email, SMS, LinkedIn" },
];

const TEAM_PHOTOS_EN = [
  { src: "/images/equipe/equipe-1-v5.webp", alt: "Sales team member at the keyboard, headset around the neck, notebook on the desk", label: "Prospecting" },
  { src: "/images/equipe/equipe-2-v3.webp", alt: "Sales team member focused on the screen during a call" },
  { src: "/images/equipe/equipe-3-v2.webp", alt: "Sales team member on a call on a laptop" },
  { src: "/images/equipe/equipe-4-v2.webp", alt: "Sales team member taking notes during a call" },
  { src: "/images/equipe/equipe-5-v3.webp", alt: "Sales team member on a call, wearing a headset, reviewing a prospect database at the desk", label: "Qualification" },
  { src: "/images/equipe/equipe-6-v3.webp", alt: "Sales team member smiling at the desk, headset around the neck", label: "Appointment setting" },
  { src: "/images/equipe/equipe-7-v3.webp", alt: "Sales team member on a call, with glasses and headset, at the keyboard" },
];

const DEVELOPER_PHOTO_EN = {
  src: "/images/equipe/developpeur.webp",
  alt: "Developer from the technical team coding on a computer, headset around the neck",
};

const COPY = {
  fr: {
    poles: POLES,
    allFilter: "Tous",
    stats: STATS,
    photos: TEAM_PHOTOS,
    developerPhoto: DEVELOPER_PHOTO,
    photosTitle: "L'équipe au travail",
    photosIntro: "Développement, appels, emails, qualification des leads : une journée de l'équipe, à son poste.",
    developerCaption: "Pôle Technologie · Développement",
    cardTitle: "Une équipe dédiée à vos rendez-vous.",
    cardText: "Ciblage, prise de contact et qualification, avant le passage de relais à vos commerciaux.",
    linkedinLabel: (name) => `Profil LinkedIn de ${name}`,
    memberCount: (count) => <>{count} membres</>,
    heroTitle: "Notre équipe commerciale et digitale",
    crumb: "Équipe",
    heroIntro:
      "Chaque membre de notre équipe s'engage à vous accompagner avec rigueur et efficacité, pour accélérer vos performances et sécuriser vos investissements digitaux.",
    filterLabel: "Filtrer par pôle",
    statsTitle: "L'équipe en bref",
    statsIntro: "Une équipe resserrée, deux métiers sous le même toit.",
    ctaTitle: "Rejoignez l'équipe",
    ctaIntro:
      "Vous partagez notre vision de la croissance ? Nous recrutons des profils passionnés en stratégie commerciale, digital et opérations.",
    ctaPrimary: "Voir les postes ouverts",
    ctaSlotLabel: "Candidature",
    ctaSlotMeta: "sous 5 jours ouvrés",
  },
  en: {
    poles: POLES_EN,
    allFilter: "All",
    stats: STATS_EN,
    photos: TEAM_PHOTOS_EN,
    developerPhoto: DEVELOPER_PHOTO_EN,
    photosTitle: "The team at work",
    photosIntro: "Development, calls, emails, lead qualification: a day with the team, at their desks.",
    developerCaption: "Technology Team · Development",
    cardTitle: "A team dedicated to your meetings.",
    cardText: "Targeting, outreach and qualification, before the handoff to your sales reps.",
    linkedinLabel: (name) => `${name}'s LinkedIn profile`,
    memberCount: (count) => <>{count} members</>,
    heroTitle: "Our sales and digital team",
    crumb: "Team",
    heroIntro:
      "Every member of our team is committed to supporting you with rigor and efficiency, to accelerate your performance and secure your digital investments.",
    filterLabel: "Filter by team",
    statsTitle: "The team at a glance",
    statsIntro: "A tight-knit team, two trades under one roof.",
    ctaTitle: "Join the team",
    ctaIntro:
      "Do you share our vision of growth? We are hiring passionate people in sales strategy, digital and operations.",
    ctaPrimary: "See open positions",
    ctaSlotLabel: "Application",
    ctaSlotMeta: "within 5 business days",
  },
};

/* The team at work: a grid of portraits, closed by a short caption cell. */
function TeamPhotos({ t }) {
  return (
    <section
      aria-label={t.photosTitle}
      className="border-b border-[#0D332B]/10 bg-[#FCFDFC] py-24 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHead
          size="md"
          title={t.photosTitle}
          intro={t.photosIntro}
        />

        <ul className="mt-12 grid grid-cols-2 gap-3 md:mt-16 md:gap-4 lg:grid-cols-4">
          <Reveal
            as="li"
            className="relative col-span-2 row-span-2 aspect-[3/4] overflow-hidden rounded-2xl bg-[#0D332B]/5"
          >
            <Image
              src={t.developerPhoto.src}
              alt={t.developerPhoto.alt}
              fill
              sizes="(min-width: 1280px) 616px, (min-width: 1024px) 47vw, 96vw"
              className="object-cover"
            />
            <p className="absolute bottom-4 left-4 rounded-full bg-[#0D332B]/85 px-4 py-2 text-[13px] font-semibold tracking-[-0.01em] text-[#F7FAF8] md:bottom-6 md:left-6 md:text-sm">
              {t.developerCaption}
            </p>
          </Reveal>
          {t.photos.map((photo, index) => (
            <Reveal
              as="li"
              key={photo.src}
              delay={Math.min(index, 4) * 60}
              className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#0D332B]/5"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 1280px) 300px, (min-width: 1024px) 23vw, 48vw"
                className="object-cover"
              />
              {photo.label && (
                <p className="absolute bottom-3 left-3 whitespace-nowrap rounded-full bg-[#0D332B]/85 px-3 py-1.5 text-[11px] font-semibold tracking-[-0.01em] text-[#F7FAF8] md:bottom-4 md:left-4 md:text-[13px]">
                  {photo.label}
                </p>
              )}
            </Reveal>
          ))}
          <li className="flex aspect-[3/4] flex-col justify-end rounded-2xl bg-[#0D332B] p-5 text-[#F7FAF8] md:p-7">
            <p className="font-heading text-[1.25rem] font-semibold leading-tight tracking-[-0.03em] md:text-[1.6rem]">
              {t.cardTitle}
            </p>
            <p className="mt-3 text-[14px] leading-relaxed text-[#F7FAF8]/75 md:text-[15px]">
              {t.cardText}
            </p>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* One member, one hairline row: name and role, then what they hold. */
function MemberRow({ member, index, t }) {
  return (
    <Reveal
      as="li"
      delay={Math.min(index, 4) * 60}
      className="grid gap-3 border-b border-[#0D332B]/14 px-1 py-7 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)_2.75rem] md:items-baseline md:gap-10 md:px-3 md:py-8"
    >
      <div className="min-w-0">
        {member.photo && (
          <div className="relative mb-5 aspect-[4/5] w-36 overflow-hidden rounded-[18px] bg-[#1A4D43] md:w-44">
            <Image
              src={member.photo.src}
              alt={member.photo.alt}
              fill
              sizes="(min-width: 768px) 176px, 144px"
              className="object-cover"
              style={{ objectPosition: member.photo.position || "center" }}
            />
          </div>
        )}
        <h3 className="font-heading text-[1.3rem] font-semibold leading-tight tracking-[-0.03em] text-[#0D332B] md:text-[1.5rem]">
          {member.name}
        </h3>
        <p className="mt-1.5 text-[15px] font-medium leading-snug text-[#0D332B]/80">
          {member.role}
        </p>
        {member.focus && (
          <p className="mt-3 font-mono text-[0.75rem] tracking-normal text-[#4E605B]/90">
            {member.focus.join(" · ")}
          </p>
        )}
      </div>

      <p className="max-w-[60ch] text-[15px] leading-relaxed text-[#4E605B] md:text-base">
        {member.description}
      </p>

      <div className="md:justify-self-end">
        {member.linkedin && (
          <a
            href={member.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.linkedinLabel(member.name)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0D332B]/18 text-[#0D332B] transition-colors duration-300 hover:border-[#0D332B] hover:bg-[#0D332B] hover:text-[#F7FAF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D332B] focus-visible:ring-offset-2"
          >
            <Linkedin size={17} aria-hidden="true" />
          </a>
        )}
      </div>
    </Reveal>
  );
}

/* A pôle: its name and mission on the left, the roster on the right. */
function PoleBlock({ pole, t }) {
  return (
    <section
      aria-labelledby={`pole-${pole.id}`}
      className="grid gap-8 lg:grid-cols-12 lg:gap-16"
    >
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-28">
          <Reveal
            as="h2"
            variant="mask"
            id={`pole-${pole.id}`}
            className="font-heading text-[clamp(1.9rem,3.2vw,2.75rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-[#0D332B]"
          >
            {pole.label}
          </Reveal>
          <Reveal as="p" delay={120} className="mt-4 max-w-[46ch] text-base leading-relaxed text-[#4E605B]">
            {pole.tagline}
          </Reveal>
          <p className="mt-5 font-mono text-[0.75rem] tracking-normal text-[#4E605B]/90">
            {t.memberCount(pole.members.length)}
          </p>
        </div>
      </div>

      <ul className="border-t border-[#0D332B]/14 lg:col-span-8">
        {pole.members.map((member, index) => (
          <MemberRow key={member.name} member={member} index={index} t={t} />
        ))}
      </ul>
    </section>
  );
}

export default function EquipeClient() {
  const locale = useLocale();
  const t = pick(COPY, locale);
  const [department, setDepartment] = useState("all");

  const visiblePoles =
    department === "all" ? t.poles : t.poles.filter((p) => p.id === department);

  return (
    <main className="w-full bg-[#F6F7F4] text-[#0D332B]">
      <PageHero
        title={t.heroTitle}
        breadcrumbs={[{ label: t.crumb, href: localizedPath("/equipe", locale) }]}
        intro={t.heroIntro}
        size="xl"
      />

      <TeamPhotos t={t} />
      {/* The roster, filterable by pôle. */}
      <section className="bg-[#F6F7F4] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            role="group"
            aria-label={t.filterLabel}
            className="flex flex-wrap gap-2 border-b border-[#0D332B]/10 pb-8"
          >
            {filtersFor(t.poles, t.allFilter).map((d) => {
              const active = department === d.id;
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => setDepartment(d.id)}
                  aria-pressed={active}
                  className={`min-h-11 rounded-full px-5 text-sm font-semibold tracking-[-0.01em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D332B] focus-visible:ring-offset-2 ${
                    active
                      ? "bg-[#0D332B] text-[#F7FAF8]"
                      : "border border-[#0D332B]/16 text-[#4E605B] hover:border-[#0D332B]/40 hover:text-[#0D332B]"
                  }`}
                >
                  {d.label}
                </button>
              );
            })}
          </div>

          <div className="mt-16 space-y-20 md:mt-20 md:space-y-28">
            {visiblePoles.map((pole) => (
              <PoleBlock key={pole.id} pole={pole} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* The numbers: ink on paper, tabular, modest. */}
      <section className="border-t border-[#0D332B]/10 bg-[#FCFDFC] py-24 md:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <SectionHead
              size="md"
              className="lg:col-span-5"
              title={t.statsTitle}
              intro={t.statsIntro}
            />

            <ul className="grid border-t border-[#0D332B]/14 sm:grid-cols-3 lg:col-span-7">
              {t.stats.map((stat, i) => (
                <Reveal
                  as="li"
                  key={stat.label}
                  delay={i * 80}
                  className="border-b border-[#0D332B]/14 py-8 sm:border-b-0 sm:border-r sm:px-6 sm:first:pl-0 sm:last:border-r-0 sm:py-10"
                >
                  <p className="font-heading text-[clamp(3rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.05em] text-[#0D332B] tabular-nums">
                    {stat.value}
                    {stat.suffix}
                  </p>
                  <p className="mt-3 text-[15px] font-medium text-[#4E605B]">{stat.label}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <ClosingCta
        title={t.ctaTitle}
        intro={t.ctaIntro}
        primary={{ label: t.ctaPrimary, href: localizedPath("/carrieres", locale) }}
        slotLabel={t.ctaSlotLabel}
        slotMeta={t.ctaSlotMeta}
      />
    </main>
  );
}
