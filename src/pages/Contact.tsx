import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, Linkedin, Twitter, Github } from "lucide-react";
import PageHero from "@/components/sections/PageHero";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useLang } from "@/i18n/LanguageProvider";

export default function Contact() {
  const [sending, setSending] = useState(false);
  const { t } = useLang();

  const INFO = [
    { icon: Mail, label: t("contact.info.email"), value: "hello@zingersystems.com" },
    { icon: Phone, label: t("contact.info.phone"), value: "+1 (555) 010-2024" },
    { icon: MapPin, label: t("contact.info.location"), value: t("contact.info.locationVal") },
    { icon: Clock, label: t("contact.info.response"), value: t("contact.info.responseVal") },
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
      <PageHero
        eyebrowKey="contact.hero.eyebrow"
        titleKey="contact.hero.title"
        descriptionKey="contact.hero.desc"
      />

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
              {INFO.map((i) => (
                <div key={i.label} className="card-zs flex items-start gap-4 hover:translate-y-0">
                  <div className="icon-tile shrink-0">
                    <i.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{i.label}</p>
                    <p className="mt-1 text-base font-semibold text-primary">{i.value}</p>
                  </div>
                </div>
              ))}

              <div className="card-zs hover:translate-y-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">{t("contact.info.follow")}</p>
                <div className="flex gap-3">
                  {[Linkedin, Twitter, Github].map((Icon, i) => (
                    <a
                      key={i}
                      href="#"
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
