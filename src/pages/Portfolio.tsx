import { useState } from "react";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import SectionHeading from "@/components/sections/SectionHeading";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";

const FILTERS = ["All", "Fintech", "Healthcare", "E-commerce", "SaaS"];

const PROJECTS = [
  { img: p1, title: "Nova Finance Dashboard", category: "Fintech", tags: ["SaaS", "React", "AWS"] },
  { img: p2, title: "MediTrack Patient Portal", category: "Healthcare", tags: ["Mobile", "HIPAA"] },
  { img: p3, title: "Loop Commerce Storefront", category: "E-commerce", tags: ["Web", "Next.js"] },
  { img: p1, title: "PayStream Payment Rail", category: "Fintech", tags: ["Backend", "Go"] },
  { img: p2, title: "ClinicSync Scheduling", category: "Healthcare", tags: ["SaaS", "Web"] },
  { img: p3, title: "Vault SaaS Admin", category: "SaaS", tags: ["Dashboard", "TypeScript"] },
];

const CASE = {
  title: "Nova Finance — From monthly releases to daily deploys",
  problem: "A growing fintech was stuck shipping once a month due to a fragile, manual deployment process. Every release meant late nights and rollbacks.",
  solution: "We rebuilt the CI/CD pipeline, containerized the platform, and added end-to-end testing and progressive rollouts — without freezing feature work.",
  result: "Releases moved from monthly to daily. Production incidents dropped 60%. The engineering team now ships with confidence.",
};

export default function Portfolio() {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Selected work from teams that ship."
        description="A glimpse into the products, platforms, and pipelines we've built for clients across industries."
      />

      <section className="section-pad">
        <div className="container-zs">
          {/* Filter bar */}
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={cn(
                  "px-5 py-2.5 rounded-full text-sm font-semibold transition-all",
                  filter === f
                    ? "bg-primary text-primary-foreground shadow-cta"
                    : "bg-surface text-foreground/70 hover:bg-muted border border-border"
                )}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((p, i) => (
              <article key={`${p.title}-${i}`} className="group card-zs p-0 overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={p.img}
                    alt={p.title}
                    width={1200}
                    height={900}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {p.tags.map((t) => (
                      <span key={t} className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                        {t}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-xl text-navy">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.category}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDY */}
      <section className="section-pad bg-surface">
        <div className="container-zs">
          <SectionHeading
            eyebrow="Featured Case Study"
            title={CASE.title}
          />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {[
              { label: "Problem", text: CASE.problem },
              { label: "Solution", text: CASE.solution },
              { label: "Result", text: CASE.result },
            ].map((b, i) => (
              <div key={b.label} className="card-zs">
                <div className="text-5xl font-black text-gradient">0{i + 1}</div>
                <h3 className="mt-4 text-xl text-navy">{b.label}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild size="lg">
              <a href="/contact">Start your project <ArrowRight /></a>
            </Button>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
