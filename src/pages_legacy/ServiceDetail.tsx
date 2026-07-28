import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/contact";
import { Button } from "@/components/ui/button";
import CtaBand from "@/components/sections/CtaBand";
import { useLang } from "@/i18n/LanguageProvider";
import { getServiceBySlug, SERVICES } from "@/data/services";
import { getProjectsByService } from "@/data/projects";
import NotFound from "./NotFound";

export default function ServiceDetail() {
  const { slug = "" } = useParams();
  const { t, lang } = useLang();
  const service = getServiceBySlug(slug);

  if (!service) return <NotFound />;

  const c = service.content;
  const others = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);
  const relatedProjects = getProjectsByService(service.slug).slice(0, 3);

  const labels = {
    en: { back: "Back to services", overview: "Overview", stack: "Tech we use", explore: "Explore other services" },
    fr: { back: "Retour aux services", overview: "Aperçu", stack: "Technologies utilisées", explore: "Voir les autres services" },
  }[lang];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero text-white">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute top-1/2 -right-32 h-96 w-96 -translate-y-1/2 rounded-full bg-cyan/15 blur-3xl" />
        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-secondary/30 blur-3xl" />

        <div className="container-zs relative py-20 md:py-28">
          <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white transition-colors">
            <ArrowLeft className="h-4 w-4" /> {labels.back}
          </Link>

          <div className="mt-8 grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                {t("services.hero.eyebrow")}
              </span>
              <h1 className="mt-4 text-white">{t(service.titleKey)}</h1>
              <p className="mt-5 text-lg md:text-xl text-white/75 leading-relaxed max-w-2xl">{c.tagline[lang]}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" /> {t("cta.engineer")}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline-light">
                  <Link to="/contact">{t("cta.hire")}</Link>
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="absolute inset-0 rounded-3xl bg-cyan/20 blur-3xl" />
                <img
                  src={service.img}
                  alt={t(service.titleKey)}
                  className="relative rounded-3xl border border-white/15 shadow-cta object-cover aspect-[4/3]"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW + KEY BENEFITS */}
      <section className="section-pad">
        <div className="container-zs grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <span className="eyebrow">{labels.overview}</span>
            <h2 className="mt-3 text-primary">{t(service.descKey)}</h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{c.overview[lang]}</p>
          </div>
          <aside className="card-zs">
            <h3 className="text-primary text-xl">{t("services.benefits")}</h3>
            <ul className="mt-5 space-y-3">
              {c.whatYouGet[lang].map((item) => (
                <li key={item} className="flex items-start gap-3 text-foreground/85">
                  <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-full bg-secondary/10 text-secondary shrink-0">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section-pad bg-surface">
        <div className="container-zs">
          <div className="max-w-2xl">
            <span className="eyebrow">{t("home.process.eyebrow")}</span>
            <h2 className="mt-3 text-primary">{t("home.process.title")}</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {c.process.map((step, i) => (
              <div key={step.title.en} className="card-zs">
                <div className="text-5xl font-black text-gradient leading-none">0{i + 1}</div>
                <h3 className="mt-5 text-primary text-xl">{step.title[lang]}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{step.desc[lang]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      {c.techStack && c.techStack.length > 0 && (
        <section className="section-pad">
          <div className="container-zs text-center">
            <span className="eyebrow">{labels.stack}</span>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {c.techStack.map((tech) => (
                <span key={tech} className="px-4 py-2 rounded-full border border-border bg-background text-sm font-semibold text-foreground/80">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* PROJECTS UNDER THIS SERVICE */}
      {relatedProjects.length > 0 && (
        <section className="section-pad bg-surface">
          <div className="container-zs">
            <div className="max-w-2xl">
              <span className="eyebrow">{t("services.relatedProjects")}</span>
              <h2 className="mt-3 text-primary">{t("services.relatedProjects")}</h2>
              <p className="mt-4 text-muted-foreground">{t("services.relatedProjects.desc")}</p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((p) => (
                <Link key={p.slug} to={`/portfolio/${p.slug}`} className="group card-zs p-0 overflow-hidden block flex flex-col">
                  <div className="aspect-[16/10] overflow-hidden bg-muted">
                    <img src={p.img} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="text-xs font-semibold text-secondary uppercase tracking-wider">{p.category}</div>
                    <h3 className="mt-2 text-lg text-primary leading-snug">{p.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-3 flex-1">{p.summary.impact[lang]}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {p.techStack.slice(0, 4).map((tech) => (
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
                <Link to="/portfolio">{t("cta.viewPortfolio")} <ArrowRight /></Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* OTHER SERVICES */}
      <section className="section-pad">
        <div className="container-zs">
          <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
            <h2 className="text-primary">{labels.explore}</h2>
            <Button asChild variant="outline">
              <Link to="/services">{t("cta.browseServices")} <ArrowRight /></Link>
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {others.map((s) => (
              <Link key={s.slug} to={`/services/${s.slug}`} className="group card-zs p-0 overflow-hidden block">
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img src={s.img} alt={t(s.titleKey)} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg text-primary">{t(s.titleKey)}</h3>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary">
                    {t("cta.learn")} <ArrowRight className="h-4 w-4" />
                  </span>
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
