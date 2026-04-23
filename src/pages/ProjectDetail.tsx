import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import CtaBand from "@/components/sections/CtaBand";
import { useLang } from "@/i18n/LanguageProvider";
import { getProjectBySlug, PROJECTS } from "@/data/projects";
import NotFound from "./NotFound";

export default function ProjectDetail() {
  const { slug = "" } = useParams();
  const { t, lang } = useLang();
  const project = getProjectBySlug(slug);

  if (!project) return <NotFound />;

  const c = project.content;
  const related = PROJECTS.filter((p) => p.slug !== project.slug).slice(0, 3);

  const labels = {
    en: {
      back: "Back to portfolio",
      overview: "Overview",
      challenge: "The challenge",
      solution: "Our approach",
      results: "Results",
      client: "Client",
      industry: "Industry",
      duration: "Duration",
      services: "Services",
      related: "More work",
      relatedDesc: "A few more projects from the studio.",
    },
    fr: {
      back: "Retour au portfolio",
      overview: "Aperçu",
      challenge: "Le défi",
      solution: "Notre approche",
      results: "Résultats",
      client: "Client",
      industry: "Secteur",
      duration: "Durée",
      services: "Services",
      related: "Autres projets",
      relatedDesc: "Quelques autres réalisations du studio.",
    },
  }[lang];

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-hero text-white">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute top-1/2 -right-32 h-96 w-96 -translate-y-1/2 rounded-full bg-cyan/15 blur-3xl" />
        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-secondary/30 blur-3xl" />

        <div className="container-zs relative py-20 md:py-28">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> {labels.back}
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10 text-white/90 border border-white/15"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <h1 className="mt-5 text-white">{project.title}</h1>
              <p className="mt-5 text-lg md:text-xl text-white/75 leading-relaxed max-w-2xl">
                {project.tagline[lang]}
              </p>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-white/50 uppercase tracking-wider text-xs">{labels.client}</div>
                <div className="mt-1 font-semibold">{c.client[lang]}</div>
              </div>
              <div>
                <div className="text-white/50 uppercase tracking-wider text-xs">{labels.industry}</div>
                <div className="mt-1 font-semibold">{c.industry[lang]}</div>
              </div>
              <div>
                <div className="text-white/50 uppercase tracking-wider text-xs">{labels.duration}</div>
                <div className="mt-1 font-semibold">{c.duration[lang]}</div>
              </div>
              <div>
                <div className="text-white/50 uppercase tracking-wider text-xs">{labels.services}</div>
                <div className="mt-1 font-semibold leading-snug">
                  {c.services[lang].join(" · ")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COVER IMAGE */}
      <section className="container-zs -mt-10 md:-mt-16 relative z-10">
        <div className="overflow-hidden rounded-3xl border border-border shadow-cta">
          <img
            src={project.img}
            alt={project.title}
            className="w-full aspect-[16/9] object-cover"
            loading="lazy"
          />
        </div>
      </section>

      {/* METRICS */}
      <section className="section-pad">
        <div className="container-zs">
          <div className="grid gap-6 md:grid-cols-3">
            {c.metrics.map((m) => (
              <div key={m.label.en} className="card-zs text-center">
                <div className="text-5xl font-black text-gradient">{m.value}</div>
                <div className="mt-3 text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                  {m.label[lang]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="section-pad bg-surface">
        <div className="container-zs grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-primary">{labels.overview}</h2>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
                {c.overview[lang]}
              </p>
            </div>
            <div>
              <h2 className="text-primary">{labels.challenge}</h2>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
                {c.challenge[lang]}
              </p>
            </div>
            <div>
              <h2 className="text-primary">{labels.solution}</h2>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
                {c.solution[lang]}
              </p>
            </div>
            <div>
              <h2 className="text-primary">{labels.results}</h2>
              <ul className="mt-5 space-y-4">
                {c.results[lang].map((r) => (
                  <li key={r} className="flex items-start gap-3 text-lg text-foreground/85">
                    <CheckCircle2 className="h-6 w-6 text-secondary shrink-0 mt-0.5" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="space-y-6">
            {c.testimonial && (
              <div className="card-zs">
                <Quote className="h-8 w-8 text-secondary" />
                <p className="mt-4 text-lg text-foreground/85 leading-relaxed italic">
                  "{c.testimonial.quote[lang]}"
                </p>
                <div className="mt-6 pt-6 border-t border-border">
                  <div className="font-semibold text-primary">{c.testimonial.author}</div>
                  <div className="text-sm text-muted-foreground">{c.testimonial.role[lang]}</div>
                </div>
              </div>
            )}
            <div className="card-zs bg-gradient-hero text-white">
              <h3 className="text-white text-xl">{t("about.cta.title")}</h3>
              <p className="mt-3 text-white/75">{t("about.cta.desc")}</p>
              <Button asChild size="lg" className="mt-6">
                <Link to="/contact">
                  {t("cta.start")} <ArrowRight />
                </Link>
              </Button>
            </div>
          </aside>
        </div>
      </section>

      {/* RELATED */}
      <section className="section-pad">
        <div className="container-zs">
          <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
            <div>
              <h2 className="text-primary">{labels.related}</h2>
              <p className="mt-3 text-muted-foreground">{labels.relatedDesc}</p>
            </div>
            <Button asChild variant="outline">
              <Link to="/portfolio">
                {t("cta.viewAll")} <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <Link
                key={p.slug}
                to={`/portfolio/${p.slug}`}
                className="group card-zs p-0 overflow-hidden block"
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-7">
                  <div className="text-xs font-semibold text-secondary uppercase tracking-wider">
                    {p.category}
                  </div>
                  <h3 className="mt-2 text-xl text-primary">{p.title}</h3>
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
