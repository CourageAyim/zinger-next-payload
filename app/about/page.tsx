"use client";

import React from "react";
import Link from "next/link";
import { Target, Eye, Heart, Award, ShieldCheck, Sparkles, Users, MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/contact";
import PageHero from "@/components/sections/PageHero";
import SectionHeading from "@/components/sections/SectionHeading";
import CtaBand from "@/components/sections/CtaBand";
import ProcessSection from "@/components/sections/ProcessSection";
import { Button } from "@/components/ui/button";
import { useLang } from "@/i18n/LanguageProvider";

const PILLARS = [
  { icon: Target, t: "about.mission.title", d: "about.mission.desc" },
  { icon: Eye, t: "about.vision.title", d: "about.vision.desc" },
  { icon: Heart, t: "about.values.title", d: "about.values.desc" },
];

const ACHIEVEMENTS = [
  { icon: Award, key: "AWS Advanced Partner" },
  { icon: ShieldCheck, key: "ISO 27001 Aligned" },
  { icon: Sparkles, key: "Top 1% on Clutch" },
  { icon: Users, key: "120+ Happy Clients" },
];

export default function AboutPage() {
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
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" /> {t("cta.engineer")}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link href="/contact">{t("cta.hire")}</Link>
                </Button>
              </div>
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
          <SectionHeading eyebrowKey="about.mvv.eyebrow" titleKey="about.mvv.title" />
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

      {/* APPROACH = OUR PROCESS */}
      <ProcessSection variant="default" />

      {/* ACHIEVEMENTS */}
      <section className="section-pad bg-surface">
        <div className="container-zs">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {ACHIEVEMENTS.map((a) => (
              <div key={a.key} className="card-zs flex flex-col items-center text-center py-10">
                <div className="icon-tile mb-4">
                  <a.icon className="h-6 w-6" />
                </div>
                <p className="font-semibold text-primary">{a.key}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand titleKey="about.cta.title" descriptionKey="about.cta.desc" />
    </>
  );
}
