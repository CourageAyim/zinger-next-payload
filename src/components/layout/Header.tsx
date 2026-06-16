import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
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

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-background border-b border-border">
      {/* Mobile / Tablet bar */}
      <div className="container-zs flex lg:hidden h-20 items-center justify-between gap-4">
        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>

        <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="Zinger Systems — Home">
          <img
            src={logoMark}
            alt="Zinger Systems"
            width={44}
            height={44}
            className="h-10 w-10 md:h-11 md:w-11 rounded-full object-cover"
          />
          <span className="text-base md:text-lg font-bold tracking-tight text-primary">
            Zinger Systems
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LanguageSwitcher />
        </div>
      </div>

      {/* Desktop bar */}
      <div className="container-zs hidden lg:flex h-20 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="Zinger Systems — Home">
          <img
            src={logoMark}
            alt="Zinger Systems"
            width={44}
            height={44}
            className="h-10 w-10 md:h-11 md:w-11 rounded-full object-cover"
          />
          <span className="text-base md:text-lg font-bold tracking-tight text-primary">
            Zinger Systems
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          {NAV.map((item) =>
            item.hasSubmenu ? (
              <div key={item.to} className="relative group">
                <NavLink
                  to={item.to}
                  end={false}
                  className={({ isActive }) =>
                    cn(
                      "px-3 py-2 text-sm font-medium transition-colors inline-flex items-center",
                      isActive ? "text-primary" : "text-foreground/70 hover:text-primary",
                    )
                  }
                >
                  {item.label}
                </NavLink>
                <div className="absolute top-full left-0 hidden group-hover:block bg-background border border-border rounded-md shadow-lg py-2 min-w-[260px] z-50">
                  {SERVICES.map((svc) => (
                    <Link
                      key={svc.slug}
                      to={`/services/${svc.slug}`}
                      className={cn(
                        "block px-4 py-2 text-sm transition-colors",
                        location.pathname === `/services/${svc.slug}`
                          ? "text-primary"
                          : "text-foreground/80 hover:text-primary hover:bg-muted",
                      )}
                    >
                      {t(svc.titleKey)}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "px-3 py-2 text-sm font-medium transition-colors",
                    isActive ? "text-primary" : "text-foreground/70 hover:text-primary",
                  )
                }
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <LanguageSwitcher />
          foreground/70 hover:text-primary",
                  )
                }
              >
                {item.label}
          <Button asChild size="sm">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              {t("cta.engineer")}
            </a>
          </Button>
        </div>
      </div>

      {/* Mobile menu — simple stacked list with submenu */}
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
                      isActive ? "text-primary" : "text-foreground/80",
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
              <Button asChild size="sm" className="w-full">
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
