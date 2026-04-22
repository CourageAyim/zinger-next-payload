import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLang } from "@/i18n/LanguageProvider";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import logoMark from "@/assets/zinger-mark.jpeg";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { t } = useLang();

  const NAV = [
    { to: "/", label: t("nav.home") },
    { to: "/about", label: t("nav.about") },
    { to: "/services", label: t("nav.services") },
    { to: "/industries", label: t("nav.industries") },
    { to: "/portfolio", label: t("nav.portfolio") },
    { to: "/blog", label: t("nav.blog") },
    { to: "/contact", label: t("nav.contact") },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "bg-background/85 backdrop-blur-lg border-b border-border/60 shadow-sm" : "bg-transparent",
      )}
    >
      <div className="container-zs flex h-20 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2.5 group shrink-0" aria-label="Zinger Systems — Home">
          <img
            src={logoMark}
            alt=""
            width={40}
            height={40}
            className="h-10 w-10 rounded-lg object-cover"
          />
          <span className="text-lg font-bold tracking-tight text-primary hidden sm:inline">
            Zinger<span className="text-secondary"> Systems</span>
          </span>
        </Link>

        <nav className="hidden xl:flex items-center gap-1">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                cn(
                  "px-3.5 py-2 text-sm font-medium rounded-full transition-colors",
                  isActive ? "text-primary bg-primary/8" : "text-foreground/70 hover:text-foreground",
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden xl:flex items-center gap-3">
          <LanguageSwitcher />
          <Button asChild size="sm">
            <Link to="/contact">{t("nav.cta")}</Link>
          </Button>
        </div>

        <div className="xl:hidden flex items-center gap-2">
          <LanguageSwitcher />
          <button
            className="p-2 rounded-lg text-foreground"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden bg-background border-t border-border">
          <div className="container-zs py-6 flex flex-col gap-1">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "px-4 py-3 rounded-lg text-base font-medium",
                    isActive ? "text-primary bg-primary/10" : "text-foreground/80 hover:bg-muted",
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Button asChild className="mt-3">
              <Link to="/contact">{t("nav.cta")}</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
