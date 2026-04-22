import { Rocket, Building, Building2, HeartHandshake } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import SectionHeading from "@/components/sections/SectionHeading";
import { useLang } from "@/i18n/LanguageProvider";

const INDUSTRIES = [
  { icon: Rocket, tKey: "ind.startup.title", dKey: "ind.startup.desc" },
  { icon: Building, tKey: "ind.sme.title", dKey: "ind.sme.desc" },
  { icon: Building2, tKey: "ind.enterprise.title", dKey: "ind.enterprise.desc" },
  { icon: HeartHandshake, tKey: "ind.ngo.title", dKey: "ind.ngo.desc" },
];

export default function Industries() {
  const { t } = useLang();
  return (
    <>
      <PageHero
        eyebrowKey="ind.hero.eyebrow"
        titleKey="ind.hero.title"
        descriptionKey="ind.hero.desc"
      />

      <section className="section-pad">
        <div className="container-zs">
          <SectionHeading
            eyebrowKey="ind.section.eyebrow"
            titleKey="ind.section.title"
            descriptionKey="ind.section.desc"
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {INDUSTRIES.map((i) => (
              <div key={i.tKey} className="card-zs flex flex-col">
                <div className="icon-tile mb-5">
                  <i.icon className="h-6 w-6" />
                </div>
                <h3 className="text-xl text-primary">{t(i.tKey)}</h3>
                <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed">{t(i.dKey)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand titleKey="ind.cta.title" descriptionKey="ind.cta.desc" />
    </>
  );
}
