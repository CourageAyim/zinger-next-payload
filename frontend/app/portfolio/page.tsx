import PageHero from "@/components/sections/PageHero";
import StatsStrip from "@/components/sections/StatsStrip";
import CtaBand from "@/components/sections/CtaBand";
import PortfolioListClient from "@/components/portfolio/PortfolioListClient";
import { PROJECTS } from "@/data/projects";

async function fetchProjectsFromPayload() {
  const payloadUrl = process.env.PAYLOAD_URL;
  if (!payloadUrl) return null;
  try {
    const res = await fetch(`${payloadUrl}/api/projects?limit=0`, { cache: "no-store" });
    if (!res.ok) return null;
    const json = await res.json();
    // Payload usually returns { docs: [...] } for find responses
    return json?.docs ?? json;
  } catch (e) {
    return null;
  }
}

export default async function PortfolioPage() {
  const remote = await fetchProjectsFromPayload();
  const projects = Array.isArray(remote) && remote.length > 0 ? remote : PROJECTS;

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

