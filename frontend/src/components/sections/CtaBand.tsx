"use client";

import Link from "next/link";
import { ArrowRight, Calendar, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/i18n/LanguageProvider";
import { WHATSAPP_URL } from "@/lib/contact";

interface Props {
  titleKey?: string;
  descriptionKey?: string;
  primaryKey?: string;
  /** If provided, overrides default WhatsApp link */
  primaryTo?: string;
  primaryExternal?: boolean;
  secondaryKey?: string;
  secondaryTo?: string;
}

/**
 * Global contact band. Default primary CTA: "Speak with an Engineer" → WhatsApp.
 */
export default function CtaBand({
  titleKey = "about.cta.title",
  descriptionKey = "about.cta.desc",
  primaryKey = "cta.engineer",
  primaryTo,
  primaryExternal,
  secondaryKey = "cta.book",
  secondaryTo = "/contact",
}: Props) {
  const { t } = useLang();
  const primaryHref = primaryTo ?? WHATSAPP_URL;
  const isExternal = primaryExternal ?? !primaryTo;

  return (
    <section className="section-pad">
      <div className="container-zs">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-hero px-8 py-16 md:px-16 md:py-20 text-white">
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-cyan/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-secondary/30 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-8">
              <h2 className="text-white">{t(titleKey)}</h2>
              <p className="mt-5 text-lg text-white/75 max-w-2xl">{t(descriptionKey)}</p>
            </div>
            <div className="lg:col-span-4 flex flex-col items-start gap-3 lg:items-end">
              <Button asChild size="lg">
                {isExternal ? (
                  <a href={primaryHref} target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-4 w-4" /> {t(primaryKey)}
                  </a>
                ) : (
                  <Link href={primaryHref}>
                    {t(primaryKey)} <ArrowRight />
                  </Link>
                )}
              </Button>
              <Button asChild size="lg" variant="outline-light">
                <Link href={secondaryTo}>
                  <Calendar className="h-4 w-4" /> {t(secondaryKey)}
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
