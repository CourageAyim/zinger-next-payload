import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Code2, Cloud, Layers, Shield, Rocket, Users, Star, CheckCircle2, TestTube2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import CtaBand from "@/components/sections/CtaBand";
import SectionHeading from "@/components/sections/SectionHeading";
import TrustStrip from "@/components/sections/TrustStrip";
import HeroSlider from "@/components/sections/HeroSlider";
import ProcessSection from "@/components/sections/ProcessSection";
import { useLang } from "@/i18n/LanguageProvider";
import { PROJECTS } from "@/data/projects";
import { POSTS, FEATURED_POST } from "@/data/posts";
import team1 from "@/assets/hero-team-1.jpg";
import team2 from "@/assets/hero-team-2.jpg";
import team3 from "@/assets/hero-team-3.jpg";

const SERVICES = [
  { icon: Code2, titleKey: "svc.software.title", descKey: "svc.software.desc", slug: "custom-software-development" },
  { icon: Cloud, titleKey: "svc.devops.title", descKey: "svc.devops.desc", slug: "devops-automation" },
  { icon: TestTube2, titleKey: "svc.qa.title", descKey: "svc.qa.desc", slug: "software-testing-qa" },
  { icon: Layers, titleKey: "svc.digital.title", descKey: "svc.digital.desc", slug: "digital-solutions-analytics" },
];

const WHY = [
  { icon: Rocket, t: "home.why.ship", d: "home.why.shipDesc" },
  { icon: Shield, t: "home.why.last", d: "home.why.lastDesc" },
  { icon: Users, t: "home.why.senior", d: "home.why.seniorDesc" },
  { icon: CheckCircle2, t: "home.why.transparent", d: "home.why.transparentDesc" },
];

const TESTIMONIALS = [
  {
    quoteEn: "Zinger Systems rebuilt our deployment pipeline in three weeks. Releases went from monthly to daily.",
    quoteFr: "Zinger Systems a reconstruit notre pipeline de déploiement en trois semaines. Nous sommes passés d'une release par mois à une par jour.",
    name: "Sarah Chen", role: "VP Engineering, Nova Finance",
  },
  {
    quoteEn: "They write the kind of code we would have written if we had the time. A true extension of our team.",
    quoteFr: "Ils écrivent le genre de code que nous aurions écrit si nous en avions eu le temps. Une véritable extension de notre équipe.",
    name: "Marcus Bennett", role: "CTO, MediTrack",
  },
  {
    quoteEn: "Clear communication, fair pricing, and senior engineers from day one. We don't work with anyone else.",
    quoteFr: "Communication claire, tarifs justes et ingénieurs seniors dès le premier jour. Nous ne travaillons avec personne d'autre.",
    name: "Priya Raman", role: "Founder, Loop Commerce",
  },
];

export default function Index() {
  const { t, lang } = useLang();
  const showcase = PROJECTS.slice(0, 4);
  const featured = FEATURED_POST;
  const articles = POSTS.filter((p) => p.slug !== featured.slug && p.type === "article").slice(0, 2);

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
                  <Link to="/portfolio">
                    {t("cta.exploreWork")} <ArrowRight />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline-light">
                  <Link to="/services">{t("cta.viewServices")}</Link>
                </Button>
              </div>

              <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-xl">
                {[
                  { k: "120+", v: t("home.stats.projects") },
                  { k: "98%", v: t("home.stats.retention") },
                  { k: "12", v: t("home.stats.experience") },
                  { k: "8", v: t("home.stats.industries") },
                ].map((s) => (
                  <div key={s.v}>
                    <div className="text-2xl md:text-3xl font-bold text-white">{s.k}</div>
                    <div className="text-xs text-white/55 mt-1 leading-snug">{s.v}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 animate-fade-in">
              <HeroSlider
                slides={[
                  { src: team1, alt: "Engineers pair programming", caption: lang === "fr" ? "Pair programming en sprint" : "Pair programming during sprint" },
                  { src: team2, alt: "Designer and engineer at whiteboard", caption: lang === "fr" ? "Atelier d'architecture système" : "System architecture workshop" },
                  { src: team3, alt: "Sprint planning standup", caption: lang === "fr" ? "Démo hebdomadaire avec le client" : "Weekly client demo" },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <TrustStrip />

      {/* PORTFOLIO SHOWCASE */}
      <section className="section-pad bg-surface">
        <div className="container-zs">
          <SectionHeading
            eyebrowKey="home.portfolio.eyebrow"
            titleKey="home.portfolio.title"
            descriptionKey="home.portfolio.desc"
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {showcase.map((p) => (
              <Link key={p.slug} to={`/portfolio/${p.slug}`} className="group card-zs p-0 overflow-hidden block">
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img src={p.img} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-secondary">{p.category}</p>
                  <h3 className="mt-2 text-lg text-primary leading-snug">{p.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground line-clamp-2">{p.summary.impact[lang]}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild size="lg">
              <Link to="/portfolio">{t("cta.viewPortfolio")} <ArrowRight /></Link>
            </Button>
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

      {/* WHAT WE OFFER */}
      <section className="section-pad bg-surface">
        <div className="container-zs">
          <SectionHeading
            eyebrowKey="home.services.eyebrow"
            titleKey="home.services.title"
            descriptionKey="home.services.desc"
          />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SERVICES.map((s) => (
              <Link key={s.titleKey} to={`/services/${s.slug}`} className="card-zs flex flex-col block">
                <div className="icon-tile mb-5">
                  <s.icon className="h-6 w-6" strokeWidth={2} />
                </div>
                <h3 className="text-xl text-primary">{t(s.titleKey)}</h3>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed flex-1">{t(s.descKey)}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary">
                  {t("cta.learn")} <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* OUR PROCESS */}
      <ProcessSection variant="default" />

      {/* TESTIMONIALS */}
      <section className="section-pad bg-surface">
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

      {/* NEWS PREVIEW */}
      <section className="section-pad">
        <div className="container-zs">
          <SectionHeading
            eyebrowKey="home.news.eyebrow"
            titleKey="home.news.title"
            descriptionKey="home.news.desc"
          />
          <div className="mt-16 grid gap-6 lg:grid-cols-12">
            {/* Featured news */}
            <Link to="/blog" className="lg:col-span-6 group card-zs p-0 overflow-hidden block">
              <div className="aspect-[16/10] overflow-hidden bg-muted">
                <img src={featured.img} alt={featured.title[lang]} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-7">
                <div className="flex items-center gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-full bg-secondary/10 text-secondary font-semibold uppercase tracking-wider">
                    {t("home.news.featured")}
                  </span>
                  <span className="text-muted-foreground flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" /> {featured.date}
                  </span>
                </div>
                <h3 className="mt-4 text-2xl text-primary leading-tight">{featured.title[lang]}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{featured.excerpt[lang]}</p>
              </div>
            </Link>

            {/* Articles list */}
            <div className="lg:col-span-6 flex flex-col gap-6">
              {articles.map((a) => (
                <Link key={a.slug} to="/blog" className="group card-zs flex gap-5 items-center hover:translate-y-0">
                  <img src={a.img} alt={a.title[lang]} loading="lazy" className="h-24 w-24 sm:h-28 sm:w-28 rounded-xl object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold uppercase tracking-wider text-secondary">{a.category}</span>
                      <span className="text-muted-foreground">·</span>
                      <span className="text-muted-foreground">{a.date}</span>
                    </div>
                    <h4 className="mt-2 text-base font-bold text-primary leading-snug line-clamp-2">{a.title[lang]}</h4>
                    <p className="mt-1.5 text-sm text-muted-foreground line-clamp-2">{a.excerpt[lang]}</p>
                  </div>
                </Link>
              ))}
              <Button asChild variant="outline" className="self-start">
                <Link to="/blog">{t("home.news.viewAll")} <ArrowRight /></Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
