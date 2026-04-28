import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Calendar, Clock, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/i18n/LanguageProvider";
import { getPostBySlug, getRelatedPosts, type PostBodyBlock } from "@/data/posts";
import { WHATSAPP_URL, PHONE_URL } from "@/lib/contact";
import { useEffect } from "react";

export default function PostDetail() {
  const { slug = "" } = useParams();
  const post = getPostBySlug(slug);
  const { t, lang } = useLang();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [slug]);

  if (!post) return <Navigate to="/blog" replace />;

  const related = getRelatedPosts(post.slug, 3);

  return (
    <>
      {/* HEADER */}
      <section className="relative overflow-hidden bg-gradient-hero text-white pt-28 md:pt-32 pb-12 md:pb-16">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-secondary/30 blur-3xl" />
        <div className="absolute top-1/2 -right-32 h-96 w-96 -translate-y-1/2 rounded-full bg-cyan/15 blur-3xl" />

        <div className="container-zs relative">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-cyan transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> {t("blog.detail.back")}
          </Link>

          <div className="mt-6 max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="px-3 py-1 rounded-full bg-cyan/20 text-cyan font-semibold uppercase tracking-wider">
                {post.category}
              </span>
              <span className="text-white/70 inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" /> {post.date}
              </span>
              <span className="text-white/70 inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" /> {post.readMin} {t("blog.detail.minRead")}
              </span>
            </div>
            <h1 className="mt-5 text-white">{post.title[lang]}</h1>
            <p className="mt-5 text-lg md:text-xl text-white/80 leading-relaxed">{post.excerpt[lang]}</p>
          </div>
        </div>
      </section>

      {/* FEATURED IMAGE */}
      <section className="relative -mt-6 md:-mt-10">
        <div className="container-zs">
          <div className="rounded-3xl overflow-hidden shadow-card border border-border bg-muted aspect-[16/8]">
            <img
              src={post.img}
              alt={post.title[lang]}
              className="h-full w-full object-cover animate-fade-in"
            />
          </div>
        </div>
      </section>

      {/* CONTENT */}
      <section className="section-pad">
        <div className="container-zs max-w-3xl">
          <article className="space-y-6">
            {post.body.map((block, i) => (
              <BodyBlock key={i} block={block} lang={lang} />
            ))}
          </article>
        </div>
      </section>

      {/* RELATED */}
      {related.length > 0 && (
        <section className="section-pad bg-surface">
          <div className="container-zs">
            <h2 className="text-primary">{t("blog.detail.related")}</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to={`/blog/${r.slug}`}
                  className="group card-zs p-0 overflow-hidden flex flex-col"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-muted">
                    <img
                      src={r.img}
                      alt={r.title[lang]}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold uppercase tracking-wider text-secondary">{r.category}</span>
                      <span className="text-muted-foreground">·</span>
                      <span className="text-muted-foreground">{r.date}</span>
                    </div>
                    <h3 className="mt-3 text-lg text-primary leading-snug group-hover:text-secondary transition-colors">
                      {r.title[lang]}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2 flex-1">{r.excerpt[lang]}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-pad">
        <div className="container-zs">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-hero px-8 py-14 md:px-14 md:py-16 text-white">
            <div className="absolute inset-0 grid-bg opacity-40" />
            <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-cyan/20 blur-3xl" />
            <div className="relative grid gap-6 lg:grid-cols-12 items-center">
              <div className="lg:col-span-8">
                <h2 className="text-white">{t("blog.detail.cta.title")}</h2>
                <p className="mt-4 text-lg text-white/80 max-w-2xl">{t("blog.detail.cta.desc")}</p>
              </div>
              <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
                <Button asChild size="lg">
                  <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" /> {t("cta.whatsapp")}
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline-light">
                  <a href={PHONE_URL}>
                    <Phone className="h-4 w-4" /> {t("cta.call")}
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function BodyBlock({ block, lang }: { block: PostBodyBlock; lang: "en" | "fr" }) {
  const content = block[lang];
  switch (block.type) {
    case "h2":
      return <h2 className="text-primary text-2xl md:text-3xl mt-4">{content as string}</h2>;
    case "p":
      return <p className="text-base md:text-lg text-foreground/85 leading-relaxed">{content as string}</p>;
    case "ul":
      return (
        <ul className="space-y-2.5 pl-5 list-disc marker:text-secondary">
          {(content as string[]).map((item, i) => (
            <li key={i} className="text-base md:text-lg text-foreground/85 leading-relaxed">
              {item}
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="border-l-4 border-secondary bg-surface rounded-r-2xl px-6 py-5 my-6 italic text-lg text-primary">
          "{content as string}"
        </blockquote>
      );
    default:
      return null;
  }
}
