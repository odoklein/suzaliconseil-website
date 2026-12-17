import { db } from "@/lib/db";
import Hero from "@/components/home/Hero";
import { isHolidaySeason } from "@/lib/holiday-season";
import ClientLogos from "@/components/home/ClientLogos";
import ServicesPoles from "@/components/home/ServicesPoles";
import ProblemSolution from "@/components/home/ProblemSolution";
import Method from "@/components/home/Method";
import Results from "@/components/home/Results";
import SuzaLinkSection from "@/components/home/SuzaLinkSection";
import ClientsTrust from "@/components/home/ClientsTrust";
import Projects from "@/components/home/Projects";
import Pricing from "@/components/home/Pricing";
import Faq from "@/components/home/Faq";
import { createPageMetadata } from "@/lib/seo";
import { professionalServiceSchema } from "@/lib/structured-data";
import JsonLd from "@/components/seo/JsonLd";

// English home page, mirror of src/app/(fr)/page.jsx. Same keyword as the H1,
// brand at the end of the title; the description starts with the brand.
const DESCRIPTION =
  "Suzali Conseil, B2B prospecting agency: lead generation, qualified meetings with your decision-makers and digital acquisition. Book a call.";

export const metadata = createPageMetadata({
  title: "B2B prospecting agency in France | Suzali Conseil",
  description: DESCRIPTION,
  path: "/en",
  locale: "en",
});

export default async function EnglishHome() {
  // Projects are stored in French only; they are shown as they are.
  let projectsData = [];
  try {
    projectsData = await db.query.projects.findMany({
      orderBy: (projects, { desc }) => [desc(projects.createdAt)],
    });
  } catch (error) {
    console.error("Failed to load projects:", error);
  }

  // Server components get locale="en"; client components read it from the layout.
  return (
    <>
      <JsonLd data={professionalServiceSchema({ description: DESCRIPTION })} />
      <Hero festive={isHolidaySeason()} />
      <ClientLogos locale="en" />
      <ServicesPoles locale="en" />
      <ProblemSolution />
      <Method />
      <Results locale="en" />
      <SuzaLinkSection locale="en" />
      <ClientsTrust locale="en" />
      <Projects projects={projectsData} />
      <Pricing locale="en" />
      <Faq locale="en" />
    </>
  );
}
