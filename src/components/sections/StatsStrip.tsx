"use client";

import { useEffect, useRef, useState } from "react";
import { Briefcase, CalendarClock, Globe2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/i18n/LanguageProvider";

interface Stat {
  icon: React.ComponentType<{ className?: string }>;
  end: number;
  suffix?: string;
  labelKey: string;
}

const STATS: Stat[] = [
  { icon: Briefcase, end: 120, suffix: "+", labelKey: "stats.projects" },
  { icon: CalendarClock, end: 12, suffix: "+", labelKey: "stats.years" },
  { icon: Globe2, end: 18, suffix: "+", labelKey: "stats.countries" },
];

function useCountUp(target: number, run: boolean, duration = 1400) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!run) return;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, run, duration]);
  return val;
}

interface Props {
  variant?: "onDark" | "onLight";
  className?: string;
}

export default function StatsStrip({ variant = "onDark", className }: Props) {
  const { t } = useLang();
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const onDark = variant === "onDark";

  return (
    <div
      ref={ref}
      className={cn(
        "grid grid-cols-1 sm:grid-cols-3 gap-4",
        className,
      )}
    >
      {STATS.map((s, i) => (
        <StatCard key={s.labelKey} stat={s} run={visible} onDark={onDark} delay={i * 120} t={t} />
      ))}
    </div>
  );
}

function StatCard({
  stat,
  run,
  onDark,
  delay,
  t,
}: {
  stat: Stat;
  run: boolean;
  onDark: boolean;
  delay: number;
  t: (k: string) => string;
}) {
  const val = useCountUp(stat.end, run);
  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className={cn(
        "group relative rounded-2xl p-5 md:p-6 transition-all duration-300 animate-fade-in",
        onDark
          ? "bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan/40 backdrop-blur-sm"
          : "bg-card border border-border hover:border-secondary hover:-translate-y-1 shadow-sm hover:shadow-card",
      )}
    >
      <div className="flex items-start gap-4">
        <div
          className={cn(
            "grid h-11 w-11 place-items-center rounded-xl shrink-0 transition-transform group-hover:scale-110",
            onDark ? "bg-cyan/15 text-cyan" : "bg-secondary/10 text-secondary",
          )}
        >
          <stat.icon className="h-5 w-5" />
        </div>
        <div className="min-w-0">
          <div
            className={cn(
              "text-3xl md:text-4xl font-bold leading-none tabular-nums",
              onDark ? "text-white" : "text-primary",
            )}
          >
            {val}
            {stat.suffix}
          </div>
          <div
            className={cn(
              "mt-2 text-xs md:text-sm font-medium leading-snug",
              onDark ? "text-white/70" : "text-muted-foreground",
            )}
          >
            {t(stat.labelKey)}
          </div>
        </div>
      </div>
    </div>
  );
}
