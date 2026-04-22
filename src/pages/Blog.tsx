import { useState } from "react";
import { ArrowRight, Calendar, Search } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import featured from "@/assets/blog-featured.jpg";
import p1 from "@/assets/portfolio-1.jpg";
import p2 from "@/assets/portfolio-2.jpg";
import p3 from "@/assets/portfolio-3.jpg";
import devops from "@/assets/service-devops.jpg";
import cloud from "@/assets/service-cloud.jpg";
import digital from "@/assets/service-digital.jpg";

const CATEGORIES = ["All", "Engineering", "DevOps", "Cloud", "Product", "Industry"];

const POSTS = [
  { img: p1, title: "Why your CI pipeline is your most underrated product", category: "DevOps", date: "Apr 12, 2026", excerpt: "Treating your pipeline like a product is the single biggest leverage point most teams miss." },
  { img: devops, title: "Kubernetes vs ECS: a pragmatic 2026 comparison", category: "Cloud", date: "Apr 04, 2026", excerpt: "Both run containers. The honest tradeoffs are about team size, not technology." },
  { img: p2, title: "Designing dashboards people actually use", category: "Product", date: "Mar 28, 2026", excerpt: "Density, hierarchy, and one ruthless rule that fixes 80% of dashboards we audit." },
  { img: cloud, title: "Cutting your AWS bill without hurting performance", category: "Cloud", date: "Mar 19, 2026", excerpt: "Six FinOps wins we apply on almost every client engagement." },
  { img: p3, title: "Migrating a monolith without freezing features", category: "Engineering", date: "Mar 10, 2026", excerpt: "The strangler-fig pattern, with the awkward parts no one writes about." },
  { img: digital, title: "Healthcare integrations: what we learned the hard way", category: "Industry", date: "Mar 02, 2026", excerpt: "HL7, FHIR, and the human side of clinical data exchange." },
];

const SIDEBAR_RECENT = POSTS.slice(0, 4);

export default function Blog() {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? POSTS : POSTS.filter((p) => p.category === filter);

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Notes from the engineering trenches."
        description="Patterns, anti-patterns, and field-tested lessons from building software at scale."
      />

      {/* FEATURED */}
      <section className="section-pad">
        <div className="container-zs">
          <article className="grid gap-10 lg:grid-cols-2 items-center">
            <div className="rounded-3xl overflow-hidden shadow-card aspect-[4/3] bg-muted">
              <img src={featured} alt="Featured post" width={1600} height={900} loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div>
              <span className="eyebrow">Featured</span>
              <h2 className="mt-3 text-navy">The 2026 state of software delivery: faster, smaller, smarter</h2>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
                A field report from 40+ engagements this year — the patterns separating teams
                that ship from teams that ship-but-suffer.
              </p>
              <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" /> Apr 18, 2026</span>
                <span>·</span>
                <span>8 min read</span>
              </div>
              <Button className="mt-8" size="lg">
                Read the article <ArrowRight />
              </Button>
            </div>
          </article>
        </div>
      </section>

      {/* MAIN GRID + SIDEBAR */}
      <section className="section-pad bg-surface">
        <div className="container-zs">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Posts */}
            <div className="lg:col-span-8">
              <div className="flex flex-wrap gap-2 mb-10">
                {CATEGORIES.map((c) => (
                  <button
                    key={c}
                    onClick={() => setFilter(c)}
                    className={cn(
                      "px-4 py-2 rounded-full text-sm font-semibold transition-all",
                      filter === c
                        ? "bg-primary text-primary-foreground shadow-cta"
                        : "bg-card text-foreground/70 hover:bg-muted border border-border"
                    )}
                  >
                    {c}
                  </button>
                ))}
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {visible.map((p, i) => (
                  <article key={i} className="group card-zs p-0 overflow-hidden flex flex-col">
                    <div className="aspect-[16/10] overflow-hidden bg-muted">
                      <img src={p.img} alt={p.title} width={1200} height={750} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex items-center gap-3 text-xs">
                        <span className="font-semibold uppercase tracking-wider text-primary">{p.category}</span>
                        <span className="text-muted-foreground">·</span>
                        <span className="text-muted-foreground">{p.date}</span>
                      </div>
                      <h3 className="mt-3 text-lg text-navy leading-snug">{p.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{p.excerpt}</p>
                      <a href="#" className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all">
                        Read more <ArrowRight className="h-4 w-4" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-8">
              <div className="card-zs">
                <h3 className="text-lg text-navy mb-4">Search</h3>
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="search"
                    placeholder="Search articles..."
                    className="w-full h-11 pl-10 pr-4 rounded-full bg-surface border border-border focus:outline-none focus:border-primary text-sm"
                  />
                </div>
              </div>

              <div className="card-zs">
                <h3 className="text-lg text-navy mb-4">Categories</h3>
                <ul className="space-y-2">
                  {CATEGORIES.filter((c) => c !== "All").map((c) => (
                    <li key={c}>
                      <button onClick={() => setFilter(c)} className="w-full text-left flex justify-between items-center py-2 text-sm text-foreground/80 hover:text-primary transition-colors">
                        <span>{c}</span>
                        <span className="text-xs text-muted-foreground">{POSTS.filter(p => p.category === c).length}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="card-zs">
                <h3 className="text-lg text-navy mb-4">Recent posts</h3>
                <ul className="space-y-4">
                  {SIDEBAR_RECENT.map((p, i) => (
                    <li key={i} className="flex gap-3">
                      <img src={p.img} alt="" width={80} height={80} loading="lazy" className="h-16 w-16 rounded-lg object-cover shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-navy leading-snug line-clamp-2">{p.title}</p>
                        <p className="text-xs text-muted-foreground mt-1">{p.date}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <CtaBand
        title="Want insights in your inbox?"
        description="One field-tested article every other week. No fluff, no spam."
        primaryLabel="Subscribe"
      />
    </>
  );
}
