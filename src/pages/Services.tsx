import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import TrustStrip from "@/components/sections/TrustStrip";
import { Button } from "@/components/ui/button";
import { useLang } from "@/i18n/LanguageProvider";
import software from "@/assets/service-software.jpg";
import devops from "@/assets/service-devops.jpg";
import cloud from "@/assets/service-cloud.jpg";
import digital from "@/assets/service-digital.jpg";

const SERVICES = [
  {
    img: software,
    titleKey: "svc.software.title",
    descKey: "svc.software.desc",
    benefits: ["svc.software.b1", "svc.software.b2", "svc.software.b3", "svc.software.b4"],
  },
  {
    img: devops,
    titleKey: "svc.devops.title",
    descKey: "svc.devops.desc",
    benefits: ["svc.devops.b1", "svc.devops.b2", "svc.devops.b3", "svc.devops.b4"],
  },
  {
    img: digital,
    titleKey: "svc.qa.title",
    descKey: "svc.qa.desc",
    benefits: ["svc.qa.b1", "svc.qa.b2", "svc.qa.b3", "svc.qa.b4"],
  },
  {
    img: cloud,
    titleKey: "svc.cloud.title",
    descKey: "svc.cloud.desc",
    benefits: ["svc.cloud.b1", "svc.cloud.b2", "svc.cloud.b3", "svc.cloud.b4"],
  },
  {
    img: digital,
    titleKey: "svc.digital.title",
    descKey: "svc.digital.desc",
    benefits: ["svc.digital.b1", "svc.digital.b2", "svc.digital.b3", "svc.digital.b4"],
  },
];

export default function Services() {
  const { t } = useLang();
  return (
    <>
      <PageHero
        eyebrowKey="services.hero.eyebrow"
        titleKey="services.hero.title"
        descriptionKey="services.hero.desc"
      />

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
                <Button asChild className="mt-9" size="lg">
                  <Link to="/contact">
                    {t("cta.discuss")} <ArrowRight />
                  </Link>
                </Button>
              </div>
              <div className="relative">
                <div className="absolute inset-0 rounded-3xl bg-gradient-cta blur-3xl opacity-15" />
                <img
                  src={s.img}
                  alt={t(s.titleKey)}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="relative rounded-3xl shadow-card border border-border/60"
                />
              </div>
            </div>
          </div>
        </section>
      ))}

      <CtaBand
        titleKey="services.cta.title"
        descriptionKey="services.cta.desc"
        primaryKey="cta.book"
      />
    </>
  );
}
