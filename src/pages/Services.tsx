import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/button";
import software from "@/assets/service-software.jpg";
import devops from "@/assets/service-devops.jpg";
import cloud from "@/assets/service-cloud.jpg";
import digital from "@/assets/service-digital.jpg";

const SERVICES = [
  {
    img: software,
    title: "Custom Software Development",
    desc: "From MVPs to enterprise platforms, we build production-grade web and mobile applications using modern, maintainable stacks.",
    benefits: [
      "Web & mobile applications",
      "API and platform engineering",
      "Tested, documented, handover-ready code",
      "React, Node, Python, Go, Swift, Kotlin",
    ],
  },
  {
    img: devops,
    title: "DevOps & Automation",
    desc: "We turn manual, error-prone deployments into automated pipelines that ship safely — multiple times a day.",
    benefits: [
      "CI/CD pipelines and release automation",
      "Containerization with Docker & Kubernetes",
      "Infrastructure-as-Code (Terraform)",
      "Monitoring, alerting & on-call setup",
    ],
  },
  {
    img: cloud,
    title: "Cloud Infrastructure",
    desc: "Architect, migrate, and run your workloads on AWS, GCP, or Azure with cost, security, and reliability dialed in.",
    benefits: [
      "Cloud architecture & migration",
      "Cost optimization & FinOps",
      "Security hardening & compliance",
      "High-availability & disaster recovery",
    ],
  },
  {
    img: digital,
    title: "Digital Solutions & Analytics",
    desc: "Internal tools, dashboards, and integrations that turn data into decisions and workflows into competitive advantage.",
    benefits: [
      "Custom dashboards & admin panels",
      "Third-party integrations & ETL",
      "Workflow automation",
      "Analytics & data visualization",
    ],
  },
];

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Engineering teams, ready when you are."
        description="Four practices, one delivery standard. Combine them or pick what you need — every engagement is staffed with senior people."
      />

      {SERVICES.map((s, i) => (
        <section key={s.title} className={`section-pad ${i % 2 === 1 ? "bg-surface" : ""}`}>
          <div className="container-zs">
            <div className={`grid gap-12 lg:gap-16 lg:grid-cols-2 items-center ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div>
                <span className="eyebrow">0{i + 1} · Service</span>
                <h2 className="mt-3 text-navy">{s.title}</h2>
                <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{s.desc}</p>
                <ul className="mt-8 space-y-3">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-full bg-primary/10 text-primary shrink-0">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      <span className="text-foreground">{b}</span>
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-9" size="lg">
                  <Link to="/contact">
                    Discuss your project <ArrowRight />
                  </Link>
                </Button>
              </div>
              <div className="relative">
                <div className="absolute inset-0 rounded-3xl bg-gradient-cta blur-3xl opacity-15" />
                <img
                  src={s.img}
                  alt={s.title}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="relative rounded-3xl shadow-card border border-border/60"
                />
              </div>
            </div>
          </div>
        </section>
      ))}

      <CtaBand
        title="Not sure which service fits?"
        description="Tell us your goal — we'll recommend the right mix and a plan to get there."
        primaryLabel="Book a Call"
      />
    </>
  );
}
