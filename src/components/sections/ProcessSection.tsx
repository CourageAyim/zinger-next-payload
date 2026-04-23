import { Compass, Map as MapIcon, Pencil, Code2, ShieldCheck, Rocket } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { useLang } from "@/i18n/LanguageProvider";

const STEPS = [
  { icon: Compass, t: "process.discovery.title", d: "process.discovery.desc" },
  { icon: MapIcon, t: "process.planning.title", d: "process.planning.desc" },
  { icon: Pencil, t: "process.design.title", d: "process.design.desc" },
  { icon: Code2, t: "process.development.title", d: "process.development.desc" },
  { icon: ShieldCheck, t: "process.testing.title", d: "process.testing.desc" },
  { icon: Rocket, t: "process.deployment.title", d: "process.deployment.desc" },
];

interface Props {
  variant?: "default" | "surface";
}

export default function ProcessSection({ variant = "surface" }: Props) {
  const { t } = useLang();
  return (
    <section className={`section-pad ${variant === "surface" ? "bg-surface" : ""}`}>
      <div className="container-zs">
        <SectionHeading
          eyebrowKey="home.process.eyebrow"
          titleKey="home.process.title"
          descriptionKey="home.process.desc"
        />
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.t} className="relative card-zs">
              <div className="flex items-center gap-4">
                <div className="icon-tile">
                  <s.icon className="h-5 w-5" />
                </div>
                <div className="text-3xl font-black text-gradient leading-none">
                  0{i + 1}
                </div>
              </div>
              <h3 className="mt-5 text-xl text-primary">{t(s.t)}</h3>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{t(s.d)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
