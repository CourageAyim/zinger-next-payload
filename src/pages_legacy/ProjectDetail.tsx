import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, Quote } from "lucide-react";
import { WHATSAPP_URL } from "@/lib/contact";
import { Button } from "@/components/ui/button";
import CtaBand from "@/components/sections/CtaBand";
import { useLang } from "@/i18n/LanguageProvider";
import { getProjectBySlug, getSimilarProjects } from "@/data/projects";
import NotFound from "./NotFound";

export default function ProjectDetail() {
  const { slug = "" } = useParams();
  const { t, lang } = useLang();
  const project = getProjectBySlug(slug);

  if (!project) return <NotFound />;

  const c = project.content;
  const similar = getSimilarProjects(project.slug, 3);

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
            <ArrowLeft className="h-4 w-4" /> {t("port.detail.back")}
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
                <div className="text-white/50 uppercase tracking-wider text-xs">{t("port.detail.client")}</div>
                <div className="mt-1 font-semibold">{c.client[lang]}</div>
              </div>
              <div>
                <div className="text-white/50 uppercase tracking-wider text-xs">{t("port.detail.industry")}</div>
                <div className="mt-1 font-semibold">{c.industry[lang]}</div>
              </div>
              <div>
                <div className="text-white/50 uppercase tracking-wider text-xs">{t("port.detail.duration")}</div>
                <div className="mt-1 font-semibold">{c.duration[lang]}</div>
              </div>
              {c.cost && (
                <div>
                  <div className="text-white/50 uppercase tracking-wider text-xs">{t("port.detail.cost")}</div>
                  <div className="mt-1 font-semibold">{c.cost[lang]}</div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* COVER IMAGE */}
      <section className="container-zs -mt-10 md:-mt-16 relative z-10">
        <div className="overflow-hidden rounded-3xl border border-border shadow-cta">
          <img src={project.img} alt={project.title} className="w-full aspect-[16/9] object-cover" loading="lazy" />
        </div>
      </section>

      {/* CONTENT */}
      <section className="section-pad">
        <div className="container-zs grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-12">
            <div>
              <h2 className="text-primary">{t("port.detail.overview")}</h2>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
                {c.overview[lang]}
              </p>
            </div>
            <div>
              <h2 className="text-primary">{t("port.detail.challenge")}</h2>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{c.challenge[lang]}</p>
            </div>
            <div>
              <h2 className="text-primary">{t("port.detail.solution")}</h2>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{c.solution[lang]}</p>
            </div>
            <div>
              <h2 className="text-primary">{t("port.detail.impact")}</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {c.metrics.map((m) => (
                  <div key={m.label.en} className="card-zs text-center">
                    <div className="text-4xl font-black text-gradient">{m.value}</div>
                    <div className="mt-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      {m.label[lang]}
                    </div>
                  </div>
                ))}
              </div>
              <ul className="mt-8 space-y-3">
                {c.results[lang].map((r) => (
                  <li key={r} className="flex items-start gap-3 text-base text-foreground/85">
                    <CheckCircle2 className="h-5 w-5 text-secondary shrink-0 mt-1" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-primary">{t("port.detail.tech")}</h2>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-full border border-border bg-background text-sm font-semibold text-foreground/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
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
              <div className="mt-6 flex flex-col gap-3">
                <Button asChild size="lg">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" /> {t("cta.engineer")}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline-light">
                  <Link to="/contact">{t("cta.book")}</Link>
                </Button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* SIMILAR PROJECTS */}
      {similar.length > 0 && (
        <section className="section-pad bg-surface">
          <div className="container-zs">
            <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
              <div>
                <h2 className="text-primary">{t("port.detail.similar")}</h2>
                <p className="mt-3 text-muted-foreground">{t("port.detail.similarDesc")}</p>
              </div>
              <Button asChild variant="outline">
                <Link to="/portfolio">{t("cta.viewPortfolio")} <ArrowRight /></Link>
              </Button>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {similar.map((p) => (
                <Link key={p.slug} to={`/portfolio/${p.slug}`} className="group card-zs p-0 overflow-hidden block">
                  <div className="aspect-[4/3] overflow-hidden bg-muted">
                    <img src={p.img} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  </div>
                  <div className="p-7">
                    <div className="text-xs font-semibold text-secondary uppercase tracking-wider">{p.category}</div>
                    <h3 className="mt-2 text-xl text-primary">{p.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{p.summary.impact[lang]}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
