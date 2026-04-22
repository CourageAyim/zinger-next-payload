import { Link } from "react-router-dom";
import { ArrowRight, Code2, Cloud, Layers, Shield, Rocket, Users, Star, CheckCircle2, TestTube2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import CtaBand from "@/components/sections/CtaBand";
import SectionHeading from "@/components/sections/SectionHeading";
import TrustStrip from "@/components/sections/TrustStrip";
import { useLang } from "@/i18n/LanguageProvider";
import heroImg from "@/assets/hero-tech.jpg";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";

const SERVICES = [
  { icon: Code2, titleKey: "svc.software.title", descKey: "svc.software.desc" },
  { icon: Cloud, titleKey: "svc.devops.title", descKey: "svc.devops.desc" },
  { icon: TestTube2, titleKey: "svc.qa.title", descKey: "svc.qa.desc" },
  { icon: Layers, titleKey: "svc.digital.title", descKey: "svc.digital.desc" },
];

const WHY = [
  { icon: Rocket, t: "home.why.ship", d: "home.why.shipDesc" },
  { icon: Shield, t: "home.why.last", d: "home.why.lastDesc" },
  { icon: Users, t: "home.why.senior", d: "home.why.seniorDesc" },
  { icon: CheckCircle2, t: "home.why.transparent", d: "home.why.transparentDesc" },
];

const PORTFOLIO = [
  { img: portfolio1, title: "Nova Finance Dashboard", tag: "Fintech · SaaS" },
  { img: portfolio2, title: "MediTrack Patient Portal", tag: "Healthcare · Mobile" },
  { img: portfolio3, title: "Loop Commerce Storefront", tag: "E-commerce · Web" },
];

const TESTIMONIALS = [
  {
    quoteEn: "Zinger Systems rebuilt our deployment pipeline in three weeks. Releases went from monthly to daily.",
    quoteFr: "Zinger Systems a reconstruit notre pipeline de déploiement en trois semaines. Nous sommes passés d'une release par mois à une par jour.",
    name: "Sarah Chen",
    role: "VP Engineering, Nova Finance",
  },
  {
    quoteEn: "They write the kind of code we would have written if we had the time. A true extension of our team.",
    quoteFr: "Ils écrivent le genre de code que nous aurions écrit si nous en avions eu le temps. Une véritable extension de notre équipe.",
    name: "Marcus Bennett",
    role: "CTO, MediTrack",
  },
  {
    quoteEn: "Clear communication, fair pricing, and senior engineers from day one. We don't work with anyone else.",
    quoteFr: "Communication claire, tarifs justes et ingénieurs seniors dès le premier jour. Nous ne travaillons avec personne d'autre.",
    name: "Priya Raman",
    role: "Founder, Loop Commerce",
  },
];

export default function Index() {
  const { t, lang } = useLang();
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero text-white">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute top-20 -left-20 h-96 w-96 rounded-full bg-secondary/30 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-cyan/15 blur-3xl" />

        <div className="container-zs relative py-20 md:py-28 lg:py-32">
          <div className="grid gap-14 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 animate-fade-up">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-cyan">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse" />
                {t("home.hero.badge")}
              </span>
              <h1 className="mt-6 text-white">
                {t("home.hero.title1")}{" "}
                <span className="text-gradient">{t("home.hero.title2")}</span>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-white/75 leading-relaxed max-w-xl">
                {t("home.hero.desc")}
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link to="/contact">
                    {t("cta.start")} <ArrowRight />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline-light">
                  <Link to="/services">{t("cta.explore")}</Link>
                </Button>
              </div>

              <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
                {[
                  { k: "120+", v: t("home.stats.projects") },
                  { k: "98%", v: t("home.stats.retention") },
                  { k: "12", v: t("home.stats.experience") },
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

      {/* TRUST STRIP */}
      <TrustStrip />

      {/* SERVICES */}
      <section className="section-pad bg-surface">
        <div className="container-zs">
          <SectionHeading
            eyebrowKey="home.services.eyebrow"
            titleKey="home.services.title"
            descriptionKey="home.services.desc"
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => (
              <div key={s.titleKey} className="card-zs flex flex-col">
                <div className="icon-tile mb-5">
                  <s.icon className="h-6 w-6" strokeWidth={2} />
                </div>
                <h3 className="text-xl text-primary">{t(s.titleKey)}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{t(s.descKey)}</p>
                <Link
                  to="/services"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary hover:gap-2.5 transition-all"
                >
                  {t("cta.learn")} <ArrowRight className="h-4 w-4" />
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
                eyebrowKey="home.why.eyebrow"
                titleKey="home.why.title"
                descriptionKey="home.why.desc"
              />
              <Button asChild className="mt-8" size="lg">
                <Link to="/about">{t("cta.more")} <ArrowRight /></Link>
              </Button>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
              {WHY.map((w) => (
                <div key={w.t} className="flex gap-4">
                  <div className="icon-tile shrink-0">
                    <w.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg text-primary">{t(w.t)}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{t(w.d)}</p>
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
            eyebrowKey="home.portfolio.eyebrow"
            titleKey="home.portfolio.title"
            descriptionKey="home.portfolio.desc"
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
                  <p className="text-xs font-semibold uppercase tracking-wider text-secondary">{p.tag}</p>
                  <h3 className="mt-2 text-xl text-primary">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="outline" size="lg">
              <Link to="/portfolio">{t("cta.viewAll")} <ArrowRight /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-pad">
        <div className="container-zs">
          <SectionHeading
            eyebrowKey="home.testi.eyebrow"
            titleKey="home.testi.title"
          />
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((tt) => (
              <figure key={tt.name} className="card-zs flex flex-col">
                <div className="flex gap-0.5 text-cyan">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-5 text-base text-primary leading-relaxed flex-1">
                  "{lang === "fr" ? tt.quoteFr : tt.quoteEn}"
                </blockquote>
                <figcaption className="mt-6 pt-6 border-t border-border">
                  <div className="font-semibold text-primary text-sm">{tt.name}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{tt.role}</div>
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
