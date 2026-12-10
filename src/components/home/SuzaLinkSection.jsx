import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Marker from "./kit/Marker";
import Reveal from "./kit/Reveal";
import SectionHead from "./kit/SectionHead";
import PortalMock from "../suzalink/PortalMock";

/*
 * The client portal as proof of "transparence": right after the Results chapter
 * ("ce que vous pouvez vérifier"), this shows WHERE the client verifies it.
 * Every line below describes something the real portal (src/app/portal) does today.
 */
const POINTS = [
  "Les contacts appelés par l'équipe, avec leur statut",
  "Vos rendez-vous à venir et passés, avec le lien visio et les notes",
  "Le tableau de bord de la semaine, sans attendre le reporting",
  "Un identifiant et un code d'accès propres à votre entreprise",
];

export default function SuzaLinkSection() {
  return (
    <section className="bg-[#F6F7F4] py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-8">
        <div className="lg:col-span-5">
          <SectionHead
            size="md"
            title={
              <>
                Chaque appel, chaque rendez-vous, <Marker>visible</Marker>.
              </>
            }
            intro="Votre mission se pilote dans SuzaLink, notre CRM. Vous y avez votre espace client : vous voyez le travail de l'équipe au moment où il se fait."
          />
          <Reveal as="ul" delay={160} className="mt-10 border-t border-[#0D332B]/10">
            {POINTS.map((point) => (
              <li key={point} className="flex items-start gap-3 border-b border-[#0D332B]/10 py-4">
                <Check size={16} strokeWidth={2.75} aria-hidden="true" className="mt-1 shrink-0 text-[#4E8D38]" />
                <span className="text-[15px] leading-snug text-[#2C4640]">{point}</span>
              </li>
            ))}
          </Reveal>
          <Reveal delay={220} className="mt-10">
            <Link
              href="/suzalink-crm"
              className="group inline-flex min-h-12 items-center gap-3 rounded-full bg-[#0D332B] px-7 py-3 text-sm font-semibold tracking-[-0.01em] text-[#F7FAF8] transition-colors duration-300 hover:bg-[#1A4D43] md:text-base"
            >
              Découvrir l&apos;espace client SuzaLink
              <ArrowRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        <Reveal variant="focus" delay={120} className="lg:col-span-7">
          <PortalMock />
        </Reveal>
      </div>
    </section>
  );
}
