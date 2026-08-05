"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, MessageCircle, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn, imageUrl } from "@/lib/utils";
import { useLang } from "@/i18n/LanguageProvider";
import type { Project } from "@/data/projects";
import { WHATSAPP_URL } from "@/lib/contact";

const FILTERS = ["All", "Fintech", "Healthcare", "E-commerce", "SaaS"] as const;

export default function PortfolioListClient({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [query, setQuery] = useState("");
  const { t, lang } = useLang();

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects
      .filter((p) => filter === "All" || p.category === filter)
      .filter((p) => {
        if (!q) return true;
        const hay = [
          p.title,
          p.category,
          ...p.tags,
          ...p.techStack,
          p.summary.challenge[lang],
          p.summary.solution[lang],
          p.summary.impact[lang],
        ]
          .join(" ")
          .toLowerCase();
        return hay.includes(q);
      });
  }, [projects, filter, query, lang]);

  return (
    <div>
      <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between mb-10">
        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-semibold transition-all",
                filter === f
                  ? "bg-primary text-primary-foreground shadow-cta"
                  : "bg-surface text-foreground/70 hover:bg-muted border border-border",
              )}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="relative lg:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("port.search")}
            className="w-full h-12 pl-11 pr-4 rounded-full bg-background border border-border focus:outline-none focus:border-primary text-sm"
          />
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="text-center text-muted-foreground py-20">{t("port.empty")}</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((p) => (
            <Link key={p.slug} href={`/portfolio/${p.slug}`} className="group card-zs p-0 overflow-hidden block flex flex-col">
              <div className="aspect-[16/10] overflow-hidden bg-muted">
                <img src={imageUrl(p.img)} alt={p.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-7 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold uppercase tracking-wider text-secondary">{p.category}</span>
                </div>
                <h3 className="mt-2 text-xl text-primary group-hover:text-secondary transition-colors">{p.title}</h3>

                <dl className="mt-5 space-y-3 text-sm flex-1">
                  <div>
                    <dt className="font-semibold text-primary">{t("port.card.challenge")}</dt>
                    <dd className="mt-1 text-muted-foreground line-clamp-2">{p.summary.challenge[lang]}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-primary">{t("port.card.solution")}</dt>
                    <dd className="mt-1 text-muted-foreground line-clamp-2">{p.summary.solution[lang]}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-primary">{t("port.card.impact")}</dt>
                    <dd className="mt-1 text-muted-foreground line-clamp-2">{p.summary.impact[lang]}</dd>
                  </div>
                </dl>

                <div className="mt-5 pt-5 border-t border-border">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">{t("port.card.tech")}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {p.techStack.slice(0, 4).map((tech) => (
                      <span key={tech} className="text-xs font-semibold px-2 py-1 rounded-md bg-secondary/10 text-secondary">{tech}</span>
                    ))}
                  </div>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary">{t("cta.learn")} <ArrowRight className="h-4 w-4" /></span>
              </div>
            </Link>
          ))}
        </div>
      )}

      <div className="mt-14 flex flex-wrap justify-center gap-3">
        <Button asChild size="lg">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
            <MessageCircle className="h-4 w-4" /> {t("cta.engineer")}
          </a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/contact">{t("cta.hire")}</Link>
        </Button>
      </div>
    </div>
  );
}
