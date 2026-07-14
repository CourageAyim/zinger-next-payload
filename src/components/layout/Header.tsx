import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLang } from "@/i18n/LanguageProvider";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import { WHATSAPP_URL } from "@/lib/contact";
import { SERVICES } from "@/data/services";
import logoMark from "@/assets/zinger-mark-dark.jpeg";

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { t } = useLang();

  const NAV = [
    { to: "/", label: t("nav.home") },
    { to: "/about", label: t("nav.about") },
    { to: "/services", label: t("nav.services"), hasSubmenu: true },
    { to: "/portfolio", label: t("nav.portfolio") },
    { to: "/blog", label: t("nav.blog") },
    { to: "/contact", label: t("nav.contact") },
  ];

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  const Logo = (
    <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="Zinger Systems — Home">
      <img
        src={logoMark}
        alt="Zinger Systems"
        width={44}
        height={44}
        className="h-10 w-10 lg:h-11 lg:w-11 rounded-full object-cover"
      />
      <span className="text-base lg:text-lg font-bold tracking-tight text-primary">
        Zinger Systems
      </span>
    </Link>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-background border-b border-border">
      {/* Mobile + Tablet bar: menu left / logo center / icons right */}
      <div className="container-zs lg:hidden grid grid-cols-3 items-center h-20 gap-2">
        <div className="flex justify-start">
          <button
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground hover:bg-muted transition-colors"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        <div className="flex justify-center">{Logo}</div>
        <div className="flex justify-end items-center gap-2">
          <ThemeToggle />
          <LanguageSwitcher />
        </div>
      </div>

      {/* Desktop bar: logo left / nav center / actions right */}
      <div className="container-zs hidden lg:flex h-20 items-center justify-between gap-6">
        {Logo}
        <nav className="flex items-center gap-1">
          {NAV.map((item) => (
            <div key={item.to} className="relative group">
              <NavLink
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "inline-flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive || (item.to === "/services" && location.pathname.startsWith("/services/"))
                      ? "text-primary"
                      : "text-foreground/75 hover:text-primary hover:bg-muted",
                  )
                }
              >
                {item.label}
                {item.hasSubmenu && <ChevronDown className="h-3.5 w-3.5" />}
              </NavLink>
              {item.hasSubmenu && (
                <div className="absolute left-0 top-full pt-2 hidden group-hover:block">
                  <div className="min-w-[260px] rounded-lg border border-border bg-background shadow-lg py-2">
                    {SERVICES.map((svc) => (
                      <Link
                        key={svc.slug}
                        to={`/services/${svc.slug}`}
                        className={cn(
                          "block px-4 py-2 text-sm transition-colors",
                          location.pathname === `/services/${svc.slug}`
                            ? "text-primary bg-muted"
                            : "text-foreground/75 hover:text-primary hover:bg-muted",
                        )}
                      >
                        {t(svc.titleKey)}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <LanguageSwitcher />
          <Button asChild size="sm">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              {t("cta.engineer")}
            </a>
          </Button>
        </div>
      </div>

      {/* Slide-down mobile/tablet menu */}
      {open && (
        <div className="lg:hidden border-t border-border bg-background">
          <div className="container-zs py-4 flex flex-col">
            {NAV.map((item) => (
              <div key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    cn(
                      "block py-3 text-base font-medium border-b border-border/60",
                      isActive ? "text-primary" : "text-foreground/80 hover:text-primary",
                    )
                  }
                >
                  {item.label}
                </NavLink>
                {item.hasSubmenu && (
                  <div className="flex flex-col border-b border-border/60">
                    {SERVICES.map((svc) => (
                      <Link
                        key={svc.slug}
                        to={`/services/${svc.slug}`}
                        className={cn(
                          "py-2 pl-4 text-sm transition-colors",
                          location.pathname === `/services/${svc.slug}`
                            ? "text-primary"
                            : "text-foreground/70 hover:text-primary",
                        )}
                      >
                        {t(svc.titleKey)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4">
              <Button asChild size="sm" className="w-full sm:w-auto">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  {t("cta.engineer")}
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
