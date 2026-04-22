import { Link } from "react-router-dom";
import { ArrowRight, Code2, Cloud, Layers, Shield, Rocket, Users, Star, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import CtaBand from "@/components/sections/CtaBand";
import SectionHeading from "@/components/sections/SectionHeading";
import heroImg from "@/assets/hero-tech.jpg";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";

const SERVICES = [
  {
    icon: Code2,
    title: "Software Development",
    desc: "Web, mobile, and platform engineering with clean architecture and tested code.",
  },
  {
    icon: Cloud,
    title: "DevOps & Cloud",
    desc: "CI/CD, containers, and infrastructure-as-code that ship safely and scale predictably.",
  },
  {
    icon: Layers,
    title: "Digital Solutions",
    desc: "Dashboards, integrations, and automations that turn workflows into competitive edge.",
  },
  {
    icon: Shield,
    title: "Consulting & Audit",
    desc: "Architecture reviews, security audits, and roadmaps you can actually execute.",
  },
];

const WHY = [
  { icon: Rocket, title: "Ship faster", desc: "Lean delivery, weekly demos, no wasted sprints." },
  { icon: Shield, title: "Built to last", desc: "Tested code, clean architecture, secure by default." },
  { icon: Users, title: "Senior team only", desc: "Engineers with 8+ years building for production." },
  { icon: CheckCircle2, title: "Transparent", desc: "Fixed scopes, clear pricing, weekly reports." },
];

const PORTFOLIO = [
  { img: portfolio1, title: "Nova Finance Dashboard", tag: "Fintech · SaaS" },
  { img: portfolio2, title: "MediTrack Patient Portal", tag: "Healthcare · Mobile" },
  { img: portfolio3, title: "Loop Commerce Storefront", tag: "E-commerce · Web" },
];

const TESTIMONIALS = [
  {
    quote: "Zinger Systems rebuilt our deployment pipeline in three weeks. Releases went from monthly to daily.",
    name: "Sarah Chen",
    role: "VP Engineering, Nova Finance",
  },
  {
    quote: "They write the kind of code we would have written if we had the time. A true extension of our team.",
    name: "Marcus Bennett",
    role: "CTO, MediTrack",
  },
  {
    quote: "Clear communication, fair pricing, and senior engineers from day one. We don't work with anyone else.",
    name: "Priya Raman",
    role: "Founder, Loop Commerce",
  },
];

export default function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero text-white">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute top-20 -left-20 h-96 w-96 rounded-full bg-electric/30 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-cyan/15 blur-3xl" />

        <div className="container-zs relative py-20 md:py-28 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-cyan">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse" />
                Software · DevOps · Digital Solutions
              </span>
              <h1 className="mt-6 text-white">
                Engineering excellence,{" "}
                <span className="text-gradient">delivered on time.</span>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-white/75 leading-relaxed max-w-xl">
                We build reliable software, automate your delivery pipeline, and design digital
                products that move your business forward.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link to="/contact">
                    Start a Project <ArrowRight />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline-light">
                  <Link to="/services">Explore Services</Link>
                </Button>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
                {[
                  { k: "120+", v: "Projects shipped" },
                  { k: "98%", v: "Client retention" },
                  { k: "12 yrs", v: "Avg experience" },
                ].map((s) => (
                  <div key={s.v}>
                    <div className="text-2xl md:text-3xl font-bold text-white">{s.k}</div>
                    <div className="text-xs text-white/55 mt-1">{s.v}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 animate-fade-in">
              <div className="relative">
                <div className="absolute inset-0 rounded-3xl bg-gradient-cta blur-3xl opacity-30" />
                <img
                  src={heroImg}
                  alt="Zinger Systems engineering platform illustration"
                  width={1600}
                  height={1200}
                  className="relative rounded-3xl shadow-2xl border border-white/10"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-pad bg-surface">
        <div className="container-zs">
          <SectionHeading
            eyebrow="What We Do"
            title="Services built for serious teams"
            description="Four core practices, one delivery standard. Pick what you need — or combine them all."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => (
              <div key={s.title} className="card-zs flex flex-col">
                <div className="icon-tile mb-5">
                  <s.icon className="h-6 w-6" strokeWidth={2} />
                </div>
                <h3 className="text-xl text-navy">{s.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{s.desc}</p>
                <Link
                  to="/services"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all"
                >
                  Learn more <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="section-pad">
        <div className="container-zs">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                align="left"
                eyebrow="Why Choose Us"
                title="Senior engineers. Predictable delivery."
                description="We replace the chaos of typical agencies with the discipline of a great in-house team — at a fraction of the cost."
              />
              <Button asChild className="mt-8" size="lg">
                <Link to="/about">More about us <ArrowRight /></Link>
              </Button>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
              {WHY.map((w) => (
                <div key={w.title} className="flex gap-4">
                  <div className="icon-tile shrink-0">
                    <w.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg text-navy">{w.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{w.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PORTFOLIO PREVIEW */}
      <section className="section-pad bg-surface">
        <div className="container-zs">
          <SectionHeading
            eyebrow="Selected Work"
            title="Recent projects we're proud of"
            description="A glimpse into what we've built for fintechs, healthcare platforms, and ambitious startups."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {PORTFOLIO.map((p) => (
              <Link key={p.title} to="/portfolio" className="group card-zs p-0 overflow-hidden block">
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
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary">{p.tag}</p>
                  <h3 className="mt-2 text-xl text-navy">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="outline" size="lg">
              <Link to="/portfolio">View all projects <ArrowRight /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-pad">
        <div className="container-zs">
          <SectionHeading
            eyebrow="Client Voices"
            title="What teams say about working with us"
          />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <figure key={t.name} className="card-zs flex flex-col">
                <div className="flex gap-0.5 text-cyan">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-5 text-base text-navy leading-relaxed flex-1">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-6 pt-6 border-t border-border">
                  <div className="font-semibold text-navy text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{t.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
