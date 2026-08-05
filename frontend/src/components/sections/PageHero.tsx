"use client";

import { ReactNode } from "react";
import { useLang } from "@/i18n/LanguageProvider";

interface Props {
  eyebrowKey?: string;
  titleKey: string;
  descriptionKey?: string;
  children?: ReactNode;
}

export default function PageHero({ eyebrowKey, titleKey, descriptionKey, children }: Props) {
  const { t } = useLang();
  return (
    <section className="relative overflow-hidden bg-gradient-hero text-white">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute top-1/2 -right-32 h-96 w-96 -translate-y-1/2 rounded-full bg-cyan/15 blur-3xl" />
      <div className="absolute -left-24 top-0 h-96 w-96 rounded-full bg-secondary/30 blur-3xl" />

      <div className="container-zs relative py-24 md:py-32">
        <div className="max-w-3xl animate-fade-in">
          {eyebrowKey && (
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan animate-pulse" />
              {t(eyebrowKey)}
            </span>
          )}
          <h1 className="mt-4 text-white">{t(titleKey)}</h1>
          {descriptionKey && (
            <p className="mt-6 text-lg md:text-xl text-white/75 leading-relaxed max-w-2xl">
              {t(descriptionKey)}
            </p>
          )}
        </div>
        {children && <div className="relative mt-12 max-w-4xl">{children}</div>}
      </div>
    </section>
  );
}
