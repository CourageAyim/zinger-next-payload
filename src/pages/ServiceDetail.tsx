import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import CtaBand from "@/components/sections/CtaBand";
import { useLang } from "@/i18n/LanguageProvider";
import { getServiceBySlug, SERVICES } from "@/data/services";
import NotFound from "./NotFound";

export default function ServiceDetail() {
  const { slug = "" } = useParams();
  const { t, lang } = useLang();
  const service = getServiceBySlug(slug);

  if (!service) return <NotFound />;

  const c = service.content;
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  const labels = {
    en: {
      back: "Back to services",
      overview: "Overview",
      whatYouGet: "What you get",
      process: "How we work",
      stack: "Tech we use",
      faq: "Frequently asked",
      explore: "Explore other services",
    },
    fr: {
      back: "Retour aux services",
      overview: "Aperçu",
      whatYouGet: "Ce que vous obtenez",
      process: "Notre méthode",
      stack: "Technologies utilisées",
      faq: "Questions fréquentes",
      explore: "Voir les autres services",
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
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> {labels.back}
          </Link>

          <div className="mt-8 grid gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
                {t("services.hero.eyebrow")}
              </span>
              <h1 className="mt-4 text-white">{t(service.titleKey)}</h1>
              <p className="mt-5 text-lg md:text-xl text-white/75 leading-relaxed max-w-2xl">
                {c.tagline[lang]}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <Link to="/contact">
                    {t("cta.discuss")} <ArrowRight />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline-light">
                  <Link to="/portfolio">{t("cta.viewAll")}</Link>
                </Button>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative">
                <div className="absolute inset-0 rounded-3xl bg-cyan/20 blur-3xl" />
                <img
                  src={service.img}
                  alt={t(service.titleKey)}
                  width={1200}
                  height={900}
                  className="relative rounded-3xl border border-white/15 shadow-cta object-cover aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW + WHAT YOU GET */}
      <section className="section-pad">
        <div className="container-zs grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <span className="eyebrow">{labels.overview}</span>
            <h2 className="mt-3 text-primary">{t(service.descKey)}</h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              {c.overview[lang]}
            </p>
          </div>
          <aside className="card-zs">
            <h3 className="text-primary text-xl">{labels.whatYouGet}</h3>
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
            <span className="eyebrow">{labels.process}</span>
            <h2 className="mt-3 text-primary">{t("about.approach.title")}</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {c.process.map((step, i) => (
              <div key={step.title.en} className="card-zs">
                <div className="text-5xl font-black text-gradient leading-none">
                  0{i + 1}
                </div>
                <h3 className="mt-5 text-primary text-xl">{step.title[lang]}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  {step.desc[lang]}
                </p>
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
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full border border-border bg-background text-sm font-semibold text-foreground/80"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="section-pad bg-surface">
        <div className="container-zs max-w-3xl">
          <span className="eyebrow">{labels.faq}</span>
          <h2 className="mt-3 text-primary">{labels.faq}</h2>
          <div className="mt-10 space-y-4">
            {c.faqs.map((faq) => (
              <details
                key={faq.q.en}
                className="group card-zs cursor-pointer"
              >
                <summary className="flex items-center justify-between gap-4 list-none">
                  <span className="font-semibold text-primary text-lg">{faq.q[lang]}</span>
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-secondary/10 text-secondary transition-transform group-open:rotate-45">
                    <span className="text-xl leading-none">+</span>
                  </span>
                </summary>
                <p className="mt-4 text-muted-foreground leading-relaxed">{faq.a[lang]}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* OTHER SERVICES */}
      <section className="section-pad">
        <div className="container-zs">
          <div className="flex items-end justify-between gap-6 mb-10 flex-wrap">
            <div>
              <h2 className="text-primary">{labels.explore}</h2>
            </div>
            <Button asChild variant="outline">
              <Link to="/services">
                {t("cta.browseServices")} <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {others.map((s) => (
              <Link
                key={s.slug}
                to={`/services/${s.slug}`}
                className="group card-zs p-0 overflow-hidden block"
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={s.img}
                    alt={t(s.titleKey)}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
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
