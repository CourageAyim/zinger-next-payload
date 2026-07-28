"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import CtaBand from "@/components/sections/CtaBand";
import { useLang } from "@/i18n/LanguageProvider";
import { imageUrl } from "@/lib/utils";
import type { Project } from "@/data/projects";
import type { Service } from "@/data/services";
import { WHATSAPP_URL } from "@/lib/contact";

export default function ServiceDetailClient({ service, relatedProjects, otherServices }: { service: Service; relatedProjects: Project[]; otherServices: Service[] }) {
  const { t, lang } = useLang();

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-hero text-white">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-secondary/30 blur-3xl" />
        <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-cyan/15 blur-3xl" />

        <div className="container-zs relative py-24 md:py-28">
          <Link href="/services" className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors">
            <ArrowLeft className="h-4 w-4" /> {t("services.hero.back")}
          </Link>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6">
              <span className="eyebrow">{t("services.hero.eyebrow")}</span>
              <h1 className="mt-4 text-4xl md:text-5xl text-white">{t(service.titleKey)}</h1>
              <p className="mt-5 text-lg text-white/75 leading-relaxed max-w-2xl">{service.content.tagline[lang]}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" /> {t("cta.engineer")}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline-light">
                  <Link href="/contact">{t("cta.hire")}</Link>
                </Button>
              </div>
            </div>
            <div className="lg:col-span-6 relative">
              <div className="absolute inset-0 rounded-3xl bg-gradient-cta blur-3xl opacity-20" />
              <img src={imageUrl(service.img)} alt={t(service.titleKey)} className="relative rounded-3xl border border-white/15 shadow-cta object-cover aspect-[4/3] w-full" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-zs grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="eyebrow">{t("services.hero.overview")}</span>
            <h2 className="mt-3 text-primary">{t(service.descKey)}</h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{service.content.overview[lang]}</p>
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-3xl border border-border bg-background p-8">
              <h3 className="text-xl text-primary">{t("services.benefits")}</h3>
              <ul className="mt-6 space-y-4 text-sm text-foreground/80">
                {service.content.whatYouGet[lang].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="mt-1 h-4 w-4 text-secondary" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-zs">
          <div className="max-w-2xl">
            <span className="eyebrow">{t("home.process.eyebrow")}</span>
            <h2 className="mt-3 text-primary">{t("services.hero.process")}</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {service.content.process.map((step, i) => (
              <div key={step.title[lang]} className="rounded-3xl border border-border bg-background p-6">
                <div className="text-5xl font-black text-gradient leading-none">0{i + 1}</div>
                <h3 className="mt-5 text-primary text-xl">{step.title[lang]}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{step.desc[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-zs text-center">
          <span className="eyebrow">{t("services.hero.stack")}</span>
          <h2 className="mt-3 text-primary">{t("services.hero.stack")}</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {service.content.techStack?.map((tech) => (
              <span key={tech} className="px-4 py-2 rounded-full border border-border bg-background text-sm font-semibold text-foreground/80">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-zs">
          <div className="max-w-2xl">
            <span className="eyebrow">{t("services.relatedProjects")}</span>
            <h2 className="mt-3 text-primary">{t("services.relatedProjects")}</h2>
            <p className="mt-4 text-muted-foreground">{t("services.relatedProjects.desc")}</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {relatedProjects.map((project) => (
              <Link key={project.slug} href={`/portfolio/${project.slug}`} className="group card-zs p-0 overflow-hidden block flex flex-col">
                <div className="aspect-[16/10] overflow-hidden bg-muted">
                  <img src={imageUrl(project.img)} alt={project.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <div className="text-xs font-semibold text-secondary uppercase tracking-wider">{project.category}</div>
                  <h3 className="mt-2 text-lg text-primary leading-snug">{project.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground line-clamp-3 flex-1">{project.summary.impact[lang]}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span key={tech} className="text-xs font-semibold px-2 py-1 rounded-md bg-secondary/10 text-secondary">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="outline">
              <Link href="/portfolio">{t("cta.viewPortfolio")} <ArrowRight /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section-pad bg-surface">
        <div className="container-zs">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <h2 className="text-primary">{t("services.hero.explore")}</h2>
            <Button asChild variant="outline">
              <Link href="/services">{t("cta.browseServices")} <ArrowRight /></Link>
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((svc) => (
              <Link key={svc.slug} href={`/services/${svc.slug}`} className="group card-zs p-0 overflow-hidden block">
              <div className="aspect-[4/3] overflow-hidden bg-surface">
                  <img src={imageUrl(svc.img)} alt={t(svc.titleKey)} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg text-primary">{t(svc.titleKey)}</h3>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{t(svc.descKey)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
