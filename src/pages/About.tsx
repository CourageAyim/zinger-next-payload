import { Target, Eye, Heart, Compass, Award, ShieldCheck, Sparkles, Users } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import SectionHeading from "@/components/sections/SectionHeading";
import CtaBand from "@/components/sections/CtaBand";

const PILLARS = [
  {
    icon: Target,
    title: "Mission",
    desc: "To help ambitious teams ship better software, faster — by combining engineering craft with operational discipline.",
  },
  {
    icon: Eye,
    title: "Vision",
    desc: "A world where every product team has access to the same engineering excellence as the top 1% of tech companies.",
  },
  {
    icon: Heart,
    title: "Values",
    desc: "Craft, candor, and customer outcomes. We measure ourselves by what we ship — not what we promise.",
  },
];

const APPROACH = [
  { step: "01", title: "Discover", desc: "We start with the problem, not the tech. Workshops, interviews, and metrics." },
  { step: "02", title: "Design", desc: "Architecture, UX, and a delivery plan with clear milestones and risk callouts." },
  { step: "03", title: "Build", desc: "Weekly demos, pair-reviewed code, automated tests. No surprises at the end." },
  { step: "04", title: "Operate", desc: "Monitoring, on-call, and iteration. Software is never done — and we know it." },
];

const ACHIEVEMENTS = [
  { icon: Award, label: "AWS Advanced Partner" },
  { icon: ShieldCheck, label: "ISO 27001 Aligned" },
  { icon: Sparkles, label: "Top 1% on Clutch" },
  { icon: Users, label: "120+ Happy Clients" },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About Zinger Systems"
        title="A senior engineering team you can actually talk to."
        description="We're a remote-first studio of software, DevOps, and product engineers helping companies build the digital systems that run their business."
      />

      {/* OUR STORY */}
      <section className="section-pad">
        <div className="container-zs">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                align="left"
                eyebrow="Our Story"
                title="Built by engineers, for engineering-driven teams."
              />
            </div>
            <div className="lg:col-span-7 space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p>
                Zinger Systems was founded by a small group of senior engineers tired of watching
                great ideas die in messy delivery. We wanted to prove that product teams of any
                size could ship like the best in the industry.
              </p>
              <p>
                Today we partner with founders, CTOs, and product leaders across fintech,
                healthcare, and SaaS — building, automating, and operating the systems that
                power their businesses.
              </p>
              <p>
                We stay small on purpose. Every engagement is staffed with senior people who care
                about your outcome as much as you do.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION VISION VALUES */}
      <section className="section-pad bg-surface">
        <div className="container-zs">
          <SectionHeading
            eyebrow="What Drives Us"
            title="Mission, Vision & Values"
          />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {PILLARS.map((p) => (
              <div key={p.title} className="card-zs flex flex-col">
                <div className="icon-tile mb-5">
                  <p.icon className="h-6 w-6" />
                </div>
                <h3 className="text-2xl text-navy">{p.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="section-pad">
        <div className="container-zs">
          <SectionHeading
            eyebrow="Our Approach"
            title="A simple, repeatable way of working"
            description="Same playbook, every project. It keeps quality high and surprises low."
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {APPROACH.map((a) => (
              <div key={a.step} className="card-zs">
                <div className="text-5xl font-black text-gradient">{a.step}</div>
                <h3 className="mt-4 text-xl text-navy">{a.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="section-pad bg-surface">
        <div className="container-zs">
          <SectionHeading
            eyebrow="Recognition"
            title="Certifications & achievements"
          />
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {ACHIEVEMENTS.map((a) => (
              <div key={a.label} className="card-zs flex flex-col items-center text-center py-10">
                <div className="icon-tile mb-4">
                  <a.icon className="h-6 w-6" />
                </div>
                <p className="font-semibold text-navy">{a.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Want to work with a team that actually delivers?"
        description="Tell us about your project. We'll send back a clear plan, timeline, and budget within two business days."
      />
    </>
  );
}
