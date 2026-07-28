import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Calendar, Search } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import CtaBand from "@/components/sections/CtaBand";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLang } from "@/i18n/LanguageProvider";
import { POSTS, FEATURED_POST } from "@/data/posts";

const CATEGORIES = ["All", "News", "Development", "DevOps", "Design"] as const;

export default function Blog() {
  const [filter, setFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [query, setQuery] = useState("");
  const { t, lang } = useLang();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return POSTS.filter((p) => filter === "All" || p.category === filter).filter((p) => {
      if (!q) return true;
      return (p.title[lang] + " " + p.excerpt[lang] + " " + p.category).toLowerCase().includes(q);
    });
  }, [filter, query, lang]);

  const news = filtered.filter((p) => p.type === "news" && p.slug !== FEATURED_POST.slug);
  const articles = filtered.filter((p) => p.type === "article");

  return (
    <>
      <PageHero
        eyebrowKey="blog.hero.eyebrow"
        titleKey="blog.hero.title"
        descriptionKey="blog.hero.desc"
      />

      {/* FEATURED NEWS */}
      <section className="section-pad">
        <div className="container-zs">
          <article className="grid gap-10 lg:grid-cols-2 items-center">
            <div className="rounded-3xl overflow-hidden shadow-card aspect-[4/3] bg-muted">
              <img src={FEATURED_POST.img} alt={FEATURED_POST.title[lang]} loading="lazy" className="h-full w-full object-cover" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs">
                <span className="px-3 py-1 rounded-full bg-secondary/10 text-secondary font-semibold uppercase tracking-wider">
                  {t("blog.featured")}
                </span>
                <span className="text-muted-foreground flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" /> {FEATURED_POST.date}
                </span>
              </div>
              <h2 className="mt-5 text-primary">{FEATURED_POST.title[lang]}</h2>
              <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{FEATURED_POST.excerpt[lang]}</p>
              <Button asChild className="mt-8" size="lg">
                <Link to={`/blog/${FEATURED_POST.slug}`}>
                  {t("cta.read")} <ArrowRight />
                </Link>
              </Button>
            </div>
          </article>
        </div>
      </section>

      {/* TOOLBAR */}
      <section className="bg-surface border-y border-border">
        <div className="container-zs py-6 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setFilter(c)}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-semibold transition-all",
                  filter === c
                    ? "bg-primary text-primary-foreground shadow-cta"
                    : "bg-card text-foreground/70 hover:bg-muted border border-border",
                )}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="relative md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("blog.searchPlaceholder")}
              className="w-full h-11 pl-11 pr-4 rounded-full bg-background border border-border focus:outline-none focus:border-primary text-sm"
            />
          </div>
        </div>
      </section>

      {/* NEWS SECTION */}
      {news.length > 0 && (
        <section className="section-pad">
          <div className="container-zs">
            <h2 className="text-primary mb-10">{t("blog.section.news")}</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {news.map((p) => (
                <PostCard key={p.slug} post={p} lang={lang} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ARTICLES SECTION */}
      <section className={cn("section-pad", news.length > 0 && "bg-surface")}>
        <div className="container-zs">
          <h2 className="text-primary mb-10">{t("blog.section.articles")}</h2>
          {articles.length === 0 ? (
            <p className="text-center text-muted-foreground py-10">{t("blog.empty")}</p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {articles.map((p) => (
                <PostCard key={p.slug} post={p} lang={lang} />
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBand titleKey="blog.cta.title" descriptionKey="blog.cta.desc" primaryKey="cta.subscribe" />
    </>
  );
}

function PostCard({ post, lang }: { post: (typeof POSTS)[number]; lang: "en" | "fr" }) {
  return (
    <Link to={`/blog/${post.slug}`} className="group card-zs p-0 overflow-hidden flex flex-col block">
      <div className="aspect-[16/10] overflow-hidden bg-muted">
        <img src={post.img} alt={post.title[lang]} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      </div>
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-3 text-xs">
          <span className="font-semibold uppercase tracking-wider text-secondary">{post.category}</span>
          <span className="text-muted-foreground">·</span>
          <span className="text-muted-foreground">{post.date}</span>
        </div>
        <h3 className="mt-3 text-lg text-primary leading-snug group-hover:text-secondary transition-colors">{post.title[lang]}</h3>
        <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">{post.excerpt[lang]}</p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-secondary group-hover:gap-2.5 transition-all">
          {post.type === "news" ? "Read news" : "Read article"} <ArrowRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
