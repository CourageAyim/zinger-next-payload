import PageHero from "@/components/sections/PageHero";
import StatsStrip from "@/components/sections/StatsStrip";
import CtaBand from "@/components/sections/CtaBand";
import PortfolioListClient from "@/components/portfolio/PortfolioListClient";
import { PROJECTS } from "@/data/projects";
import { fetchProjectsFromPayload } from "@/lib/payload";

export default async function PortfolioPage() {
  const remote = await fetchProjectsFromPayload();
  const projects = remote?.length ? remote : PROJECTS;

  return (
    <>
      <PageHero eyebrowKey="port.hero.eyebrow" titleKey="port.hero.title" descriptionKey="port.hero.desc">
        <StatsStrip />
      </PageHero>

      <section className="section-pad">
        <div className="container-zs">
          <PortfolioListClient projects={projects} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}

