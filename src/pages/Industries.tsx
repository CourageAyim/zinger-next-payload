import { Banknote, HeartPulse, ShoppingBag, GraduationCap, Factory, Plane, Building2, Cpu } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import SectionHeading from "@/components/sections/SectionHeading";

const INDUSTRIES = [
  { icon: Banknote, name: "Fintech & Payments", desc: "Secure, regulated, high-uptime platforms — from neobanks to payment rails." },
  { icon: HeartPulse, name: "Healthcare & MedTech", desc: "HIPAA-aware patient portals, clinical tools, and connected device backends." },
  { icon: ShoppingBag, name: "E-commerce & Retail", desc: "Storefronts, OMS integrations, and conversion-focused customer experiences." },
  { icon: GraduationCap, name: "EdTech & Learning", desc: "Learning platforms, content systems, and assessment tools that scale." },
  { icon: Factory, name: "Manufacturing & IoT", desc: "Real-time dashboards, device telemetry, and predictive maintenance systems." },
  { icon: Plane, name: "Travel & Logistics", desc: "Booking engines, fleet operations, and integrations with global carriers." },
  { icon: Building2, name: "Real Estate & PropTech", desc: "Listings, CRMs, and tenant portals tailored to property workflows." },
  { icon: Cpu, name: "SaaS & Startups", desc: "From idea to Series B — fractional engineering with senior leadership." },
];

export default function Industries() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Domain expertise across regulated and high-growth sectors."
        description="We've built and scaled software in industries where reliability, compliance, and speed all matter."
      />

      <section className="section-pad">
        <div className="container-zs">
          <SectionHeading
            eyebrow="Where We Work"
            title="Industries we serve"
            description="Different domains, same delivery standard."
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((i) => (
              <div key={i.name} className="card-zs">
                <div className="icon-tile mb-5">
                  <i.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg text-navy">{i.name}</h3>
                <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">{i.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Don't see your industry?"
        description="If your business runs on software, we can help. Tell us what you're building."
      />
    </>
  );
}
