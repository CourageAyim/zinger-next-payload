import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface Slide {
  src: string | { src: string } | Record<string, unknown>;
  alt: string;
  caption?: string;
}

interface Props {
  slides: Slide[];
  intervalMs?: number;
}

export default function HeroSlider({ slides, intervalMs = 5000 }: Props) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [slides.length, intervalMs]);

  return (
    <div className="relative">
      <div className="absolute inset-0 rounded-3xl bg-gradient-cta blur-3xl opacity-30" />
      <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl bg-navy-deep aspect-[4/3]">
        {slides.map((s, i) => {
          const imgSrc = typeof s.src === "string" ? s.src : (s.src as { src?: string })?.src || "";
          return (
            <img
              key={imgSrc || i}
              src={imgSrc}
              alt={s.alt}
              loading={i === 0 ? "eager" : "lazy"}
              className={cn(
                "absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms]",
                i === index ? "opacity-100" : "opacity-0",
              )}
            />
          );
        })}
        {slides[index]?.caption && (
          <div className="absolute bottom-0 inset-x-0 p-5 md:p-7 bg-gradient-to-t from-black/70 via-black/30 to-transparent">
            <p className="text-white/90 text-sm md:text-base font-medium">
              {slides[index].caption}
            </p>
          </div>
        )}
        <div className="absolute bottom-4 right-4 flex gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Slide ${i + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === index ? "bg-cyan w-6" : "bg-white/40 w-1.5 hover:bg-white/70",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
