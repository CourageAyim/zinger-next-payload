import { Link } from "react-router-dom";
import { Linkedin, Twitter, Github, Mail } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import logoMark from "@/assets/zinger-mark-dark.jpeg";

export default function Footer() {
  const { t } = useLang();

  const cols = [
    {
      title: t("footer.company"),
      links: [
        { to: "/about", label: t("nav.about") },
        { to: "/portfolio", label: t("nav.portfolio") },
        { to: "/blog", label: t("nav.blog") },
        { to: "/contact", label: t("nav.contact") },
      ],
    },
    {
      title: t("footer.services"),
      links: [
        { to: "/services", label: t("svc.software.title") },
        { to: "/services", label: t("svc.devops.title") },
        { to: "/services", label: t("svc.qa.title") },
        { to: "/services", label: t("svc.cloud.title") },
      ],
    },
    {
      title: t("footer.industries"),
      links: [
        { to: "/industries", label: t("ind.startup.title") },
        { to: "/industries", label: t("ind.sme.title") },
        { to: "/industries", label: t("ind.enterprise.title") },
        { to: "/industries", label: t("ind.ngo.title") },
      ],
    },
  ];

  return (
    <footer className="bg-primary text-white/80">
      <div className="container-zs py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3" aria-label="Zinger Systems — Home">
              <img
                src={logoMark}
                alt="Zinger Systems"
                width={64}
                height={64}
                className="h-14 w-14 rounded-full object-cover ring-2 ring-white/15"
              />
              <span className="text-xl font-bold tracking-tight text-white leading-none">
                Zinger Systems
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed max-w-sm text-white/65">
              {t("footer.tagline")}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Linkedin, Twitter, Github, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-secondary hover:border-secondary transition-colors"
                  aria-label="Social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
            <div className="mt-6">
              <LanguageSwitcher variant="dark" />
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title} className="lg:col-span-2">
              <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-5">
                {col.title}
              </h4>
              <ul className="space-y-3">
                {col.links.map((l, i) => (
                  <li key={i}>
                    <Link to={l.to} className="text-sm text-white/65 hover:text-cyan transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:col-span-2">
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-5">
              {t("footer.contact")}
            </h4>
            <ul className="space-y-3 text-sm text-white/65">
              <li>hello@zingersystems.com</li>
              <li>+1 (555) 010-2024</li>
              <li>{t("contact.info.locationVal")}</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} Zinger Systems. {t("footer.rights")}
          </p>
          <div className="flex gap-6 text-xs text-white/50">
            <a href="#" className="hover:text-white">{t("footer.privacy")}</a>
            <a href="#" className="hover:text-white">{t("footer.terms")}</a>
            <a href="#" className="hover:text-white">{t("footer.cookies")}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
