import { Link } from "react-router-dom";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import TrustStrip from "@/components/sections/TrustStrip";
import StatsStrip from "@/components/sections/StatsStrip";
import { Button } from "@/components/ui/button";
import { useLang } from "@/i18n/LanguageProvider";
import { SERVICES } from "@/data/services";
import { WHATSAPP_URL } from "@/lib/contact";

export default function Services() {
  const { t } = useLang();
  return (
    <>
      <PageHero
        eyebrowKey="services.hero.eyebrow"
        titleKey="services.hero.title"
        descriptionKey="services.hero.desc"
      >
        <StatsStrip />
      </PageHero>

      <TrustStrip bg="surface" />

      {SERVICES.map((s, i) => (
        <section key={s.titleKey} className={`section-pad ${i % 2 === 1 ? "bg-surface" : ""}`}>
          <div className="container-zs">
            <div className={`grid gap-12 lg:gap-16 lg:grid-cols-2 items-center ${i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div>
                <span className="eyebrow">0{i + 1} · {t("services.hero.eyebrow")}</span>
                <h2 className="mt-3 text-primary">{t(s.titleKey)}</h2>
                <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{t(s.descKey)}</p>
                <ul className="mt-8 space-y-3">
                  {s.benefits.map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <span className="mt-0.5 grid h-6 w-6 place-items-center rounded-full bg-secondary/10 text-secondary shrink-0">
                        <Check className="h-3.5 w-3.5" strokeWidth={3} />
                      </span>
                      <span className="text-foreground">{t(b)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-9 flex flex-wrap gap-3">
                  <Button asChild size="lg">
                    <Link to={`/services/${s.slug}`}>
                      {t("cta.learn")} <ArrowRight />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-4 w-4" /> {t("cta.engineer")}
                    </a>
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 rounded-3xl bg-gradient-cta blur-3xl opacity-15" />
                <img
                  src={s.img}
                  alt={t(s.titleKey)}
                  loading="lazy"
                  className="relative rounded-3xl shadow-card border border-border/60"
                />
              </div>
            </div>
          </div>
        </section>
      ))}

      <section className="pb-8 -mt-4">
        <div className="container-zs flex flex-wrap justify-center gap-3">
          <Button asChild size="lg" variant="outline">
            <Link to="/contact">{t("cta.hire")} <ArrowRight /></Link>
          </Button>
        </div>
      </section>

      <CtaBand
        titleKey="services.cta.title"
        descriptionKey="services.cta.desc"
      />
    </>
  );
}
