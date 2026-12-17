import { Check } from "lucide-react";
import StarterOffer from "@/components/offers/StarterOffer";
import PricingContainer from "@/components/offers/PricingContainer";
import ClientLogos from "@/components/home/ClientLogos";
import PricingFaq from "@/components/offers/PricingFaq";
import MagneticButton from "@/components/ui/MagneticButton";
import { PageHero, ClosingCta } from "@/components/kit";
import { createPageMetadata } from "@/lib/seo";
import { getOffersByIdsLocalized, getStarterOffer } from "@/lib/i18n/offers-en";

const STARTER_OFFER = getStarterOffer("en");
const [FILE_STARTER_OFFER] = getOffersByIdsLocalized(["file-starter-500"], "en");

export const metadata = createPageMetadata({
  title: "B2B prospecting pricing and services | Suzali Conseil",
  description:
    `B2B prospecting pricing: databases from ${FILE_STARTER_OFFER.price}, qualified meetings, lead generation, websites, SEO and automation. Estimate your budget online.`,
  path: "/en/pricing",
  locale: "en",
  keywords: [
    "B2B prospecting pricing",
    "B2B lead generation",
    "qualified appointment setting",
    "B2B telemarketing",
    "digital agency",
    "website design",
    "SEO",
    "CRM automation",
  ],
});

const OUTCOMES = [
  "B2B targeting adapted to your market",
  "Measurable actions, from prospecting to follow-up",
  "One point of contact to scope and launch your project",
];

export default function PricingPage() {
  return (
    <main className="min-h-screen overflow-x-clip bg-[#F6F7F4] text-[#0D332B]">
      <PageHero
        title="Our B2B prospecting offers and pricing"
        breadcrumbs={[{ label: "Offers and pricing", href: "/en/pricing" }]}
        intro="Sales prospecting, qualified meetings, lead generation, websites, SEO and CRM automation: choose the lever that moves your acquisition and conversion forward."
        meta={
          <span className="tabular-nums">
            {STARTER_OFFER.name}: <span className="text-[#F7FAF8]">{STARTER_OFFER.price}</span> per month, 3 months maximum
          </span>
        }
        actions={
          <>
            <MagneticButton href="#pack-lancement" variant="primary" className="w-full sm:w-auto">
              Start with the {STARTER_OFFER.name}
            </MagneticButton>
            <MagneticButton href="#catalogue" variant="outline-light" className="w-full sm:w-auto">
              See all offers
            </MagneticButton>
          </>
        }
        image="/images/equipe-bureaux.webp"
        imageAlt="The Suzali Conseil team in its Paris offices"
        align="center"
      >
        <ul
          className="hero-focus mt-10 max-w-[36rem] border-t border-white/12"
          style={{ "--rise-delay": "640ms" }}
        >
          {OUTCOMES.map((outcome) => (
            <li
              key={outcome}
              className="flex items-start gap-3 border-b border-white/12 px-1 py-3.5 text-[15px] text-[#E4ECE8]"
            >
              <Check
                size={16}
                strokeWidth={2.75}
                aria-hidden="true"
                className="mt-1 shrink-0 text-[#B0FF5B]"
              />
              {outcome}
            </li>
          ))}
        </ul>
      </PageHero>

      <StarterOffer />

      <section
        id="catalogue"
        className="scroll-mt-24 border-t border-[#0D332B]/10 bg-[#FCFDFC] py-24 md:py-32"
      >
        <PricingContainer />
      </section>

      <ClientLogos locale="en" />
      <PricingFaq locale="en" />

      <ClosingCta
        title="Not sure which offer fits best?"
        intro="Describe your target and your goal. We tell you the right setup and its budget, with no commitment."
        primary={{ label: "Talk to an expert", href: "/en/contact" }}
        secondary={{ label: "See our services", href: "/en/services/sales" }}
      />
    </main>
  );
}
