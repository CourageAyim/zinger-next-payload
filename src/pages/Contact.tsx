import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Clock, Send, Linkedin, Twitter, Github, MessageCircle, Calendar, ArrowRight } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useLang } from "@/i18n/LanguageProvider";

const EMAIL = "hello@zingersystems.com";
const PHONE_DISPLAY = "+1 (555) 010-2024";
const PHONE_HREF = "+15550102024";
const WHATSAPP_NUMBER = "15550102024";
const WHATSAPP_DISPLAY = "+1 (555) 010-2024";

export default function Contact() {
  const [sending, setSending] = useState(false);
  const { t } = useLang();

  const INFO = [
    {
      icon: Mail,
      label: t("contact.info.email"),
      value: EMAIL,
      href: `mailto:${EMAIL}`,
    },
    {
      icon: Phone,
      label: t("contact.info.phone"),
      value: PHONE_DISPLAY,
      href: `tel:${PHONE_HREF}`,
    },
    {
      icon: MessageCircle,
      label: t("contact.info.whatsapp"),
      value: WHATSAPP_DISPLAY,
      href: `https://wa.me/${WHATSAPP_NUMBER}`,
      external: true,
    },
    {
      icon: MapPin,
      label: t("contact.info.location"),
      value: t("contact.info.locationVal"),
    },
    {
      icon: Clock,
      label: t("contact.info.response"),
      value: t("contact.info.responseVal"),
    },
  ];

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success(t("contact.form.success"));
      (e.target as HTMLFormElement).reset();
    }, 800);
  };

  return (
    <>
      <PageHero eyebrowKey="contact.hero.eyebrow" titleKey="contact.hero.title" descriptionKey="contact.hero.desc" />

      {/* QUICK CTA STRIP */}
      <section className="bg-surface border-b border-border">
        <div className="container-zs py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-xl text-primary">{t("contact.cta.title")}</h2>
            <p className="mt-1 text-sm text-muted-foreground">{t("contact.cta.desc")}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <a href={`tel:${PHONE_HREF}`}>{t("cta.engineer")} <ArrowRight /></a>
            </Button>
            <Button asChild variant="outline">
              <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" /> {t("cta.whatsapp")}
              </a>
            </Button>
            <Button asChild variant="outline">
              <Link to="/contact"><Calendar className="h-4 w-4" /> {t("cta.book")}</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/contact">{t("cta.hire")}</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-zs">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Form */}
            <div className="lg:col-span-7">
              <div className="card-zs p-8 md:p-10">
                <h2 className="text-2xl text-primary">{t("contact.form.title")}</h2>
                <p className="mt-2 text-muted-foreground">{t("contact.form.desc")}</p>

                <form onSubmit={onSubmit} className="mt-8 grid gap-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label={t("contact.form.name")} name="name" required />
                    <Field label={t("contact.form.email")} name="email" type="email" required />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <Field label={t("contact.form.company")} name="company" />
                    <Field label={t("contact.form.phone")} name="phone" type="tel" />
                  </div>
                  <Field label={t("contact.form.subject")} name="subject" required />
                  <div>
                    <label className="block text-sm font-semibold text-primary mb-2">{t("contact.form.message")}</label>
                    <textarea
                      name="message"
                      required
                      rows={5}
                      className="w-full rounded-2xl border border-border bg-surface px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                      placeholder={t("contact.form.placeholder")}
                    />
                  </div>
                  <Button type="submit" size="lg" disabled={sending} className="w-full sm:w-auto">
                    {sending ? t("cta.sending") : <>{t("cta.send")} <Send /></>}
                  </Button>
                </form>
              </div>
            </div>

            {/* Info */}
            <div className="lg:col-span-5 space-y-4">
              {INFO.map((i) => {
                const Inner = (
                  <>
                    <div className="icon-tile shrink-0">
                      <i.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{i.label}</p>
                      <p className="mt-1 text-base font-semibold text-primary">{i.value}</p>
                    </div>
                  </>
                );
                return i.href ? (
                  <a
                    key={i.label}
                    href={i.href}
                    target={i.external ? "_blank" : undefined}
                    rel={i.external ? "noopener noreferrer" : undefined}
                    className="card-zs flex items-start gap-4 hover:translate-y-0 hover:border-secondary"
                  >
                    {Inner}
                  </a>
                ) : (
                  <div key={i.label} className="card-zs flex items-start gap-4 hover:translate-y-0">
                    {Inner}
                  </div>
                );
              })}

              <div className="card-zs hover:translate-y-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">{t("contact.info.follow")}</p>
                <div className="flex gap-3">
                  {[
                    { Icon: Linkedin, href: "https://linkedin.com" },
                    { Icon: Twitter, href: "https://twitter.com" },
                    { Icon: Github, href: "https://github.com" },
                  ].map(({ Icon, href }, i) => (
                    <a
                      key={i}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="grid h-11 w-11 place-items-center rounded-full bg-surface border border-border hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
                      aria-label="Social link"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MAP */}
      <section className="pb-20 md:pb-28">
        <div className="container-zs">
          <div className="rounded-3xl overflow-hidden shadow-card border border-border">
            <iframe
              title="Our location"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-74.05%2C40.69%2C-73.94%2C40.78&layer=mapnik"
              className="w-full h-[420px] border-0"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function Field({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-primary mb-2">
        {label} {required && <span className="text-secondary">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        className="w-full h-12 rounded-full border border-border bg-surface px-5 text-sm focus:outline-none focus:border-primary transition-colors"
        placeholder={label}
      />
    </div>
  );
}
