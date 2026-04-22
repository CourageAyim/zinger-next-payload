import { Target, Eye, Heart, Award, ShieldCheck, Sparkles, Users } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import SectionHeading from "@/components/sections/SectionHeading";
import CtaBand from "@/components/sections/CtaBand";
import { useLang } from "@/i18n/LanguageProvider";

const PILLARS = [
  { icon: Target, t: "about.mission.title", d: "about.mission.desc" },
  { icon: Eye, t: "about.vision.title", d: "about.vision.desc" },
  { icon: Heart, t: "about.values.title", d: "about.values.desc" },
];

const APPROACH = [
  { step: "01", t: "about.approach.s1", d: "about.approach.s1d" },
  { step: "02", t: "about.approach.s2", d: "about.approach.s2d" },
  { step: "03", t: "about.approach.s3", d: "about.approach.s3d" },
  { step: "04", t: "about.approach.s4", d: "about.approach.s4d" },
];

const ACHIEVEMENTS = [
  { icon: Award, key: "about.ach.aws" },
  { icon: ShieldCheck, key: "about.ach.iso" },
  { icon: Sparkles, key: "about.ach.clutch" },
  { icon: Users, key: "about.ach.clients" },
];

export default function About() {
  const { t } = useLang();
  return (
    <>
      <PageHero
        eyebrowKey="about.hero.eyebrow"
        titleKey="about.hero.title"
        descriptionKey="about.hero.desc"
      />

      {/* OUR STORY */}
      <section className="section-pad">
        <div className="container-zs">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5">
              <SectionHeading
                align="left"
                eyebrowKey="about.story.eyebrow"
                titleKey="about.story.title"
              />
            </div>
            <div className="lg:col-span-7 space-y-5 text-lg text-muted-foreground leading-relaxed">
              <p>{t("about.story.p1")}</p>
              <p>{t("about.story.p2")}</p>
              <p>{t("about.story.p3")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION VISION VALUES */}
      <section className="section-pad bg-surface">
        <div className="container-zs">
          <SectionHeading
            eyebrowKey="about.mvv.eyebrow"
            titleKey="about.mvv.title"
          />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {PILLARS.map((p) => (
              <div key={p.t} className="card-zs flex flex-col">
                <div className="icon-tile mb-5">
                  <p.icon className="h-6 w-6" />
                </div>
                <h3 className="text-2xl text-primary">{t(p.t)}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{t(p.d)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section className="section-pad">
        <div className="container-zs">
          <SectionHeading
            eyebrowKey="about.approach.eyebrow"
            titleKey="about.approach.title"
            descriptionKey="about.approach.desc"
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {APPROACH.map((a) => (
              <div key={a.step} className="card-zs">
                <div className="text-5xl font-black text-gradient">{a.step}</div>
                <h3 className="mt-4 text-xl text-primary">{t(a.t)}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{t(a.d)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="section-pad bg-surface">
        <div className="container-zs">
          <SectionHeading
            eyebrowKey="about.ach.eyebrow"
            titleKey="about.ach.title"
          />
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {ACHIEVEMENTS.map((a) => (
              <div key={a.key} className="card-zs flex flex-col items-center text-center py-10">
                <div className="icon-tile mb-4">
                  <a.icon className="h-6 w-6" />
                </div>
                <p className="font-semibold text-primary">{t(a.key)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand titleKey="about.cta.title" descriptionKey="about.cta.desc" />
    </>
  );
}
