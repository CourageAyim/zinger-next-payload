import { Link, NavLink, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  ChevronDown,
  Menu,
  X,
  MessageCircle,
  Phone,
  Mail,
  ArrowRight,
  Home,
  Info,
  Wrench,
  FolderKanban,
  Newspaper,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useLang } from "@/i18n/LanguageProvider";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ThemeToggle from "@/components/ThemeToggle";
import { SERVICES } from "@/data/services";
import { WHATSAPP_URL, PHONE_URL, EMAIL_URL, PHONE_DISPLAY, EMAIL } from "@/lib/contact";
import logoMark from "@/assets/zinger-mark-dark.jpeg";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  const { t } = useLang();

  const NAV = [
    { to: "/", label: t("nav.home"), icon: Home },
    { to: "/about", label: t("nav.about"), icon: Info },
    { to: "/services", label: t("nav.services"), icon: Wrench, hasMenu: true },
    { to: "/portfolio", label: t("nav.portfolio"), icon: FolderKanban },
    { to: "/blog", label: t("nav.blog"), icon: Newspaper },
    { to: "/contact", label: t("nav.contact"), icon: Send },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  // Lock body scroll while mobile menu is open
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "bg-background/85 backdrop-blur-lg border-b border-border/60 shadow-sm" : "bg-background/60 backdrop-blur-sm",
      )}
    >
      <div className="container-zs flex h-20 items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 shrink-0" aria-label="Zinger Systems — Home">
          <img
            src={logoMark}
            alt="Zinger Systems"
            width={48}
            height={48}
            className="h-11 w-11 md:h-12 md:w-12 rounded-full object-cover"
          />
          <span className="text-lg md:text-xl font-bold tracking-tight text-primary leading-none">
            Zinger Systems
          </span>
        </Link>

        <nav className="hidden xl:flex items-center gap-1">
          {NAV.map((item) =>
            item.hasMenu ? (
              <div
                key={item.to}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      "px-3.5 py-2 text-sm font-medium rounded-full transition-colors inline-flex items-center gap-1",
                      isActive ? "text-primary bg-primary/8" : "text-foreground/70 hover:text-foreground",
                    )
                  }
                >
                  {item.label}
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 transition-transform",
                      servicesOpen && "rotate-180",
                    )}
                  />
                </NavLink>

                {servicesOpen && (
                  <div className="absolute left-1/2 top-full -translate-x-1/2 pt-3">
                    <div className="w-64 bg-background border border-border rounded-2xl shadow-lg overflow-hidden animate-fade-in">
                      <div className="p-2">
                        {SERVICES.map((s) => (
                          <Link
                            key={s.slug}
                            to={`/services/${s.slug}`}
                            className="block px-4 py-2.5 rounded-lg text-sm font-medium text-foreground/80 hover:bg-muted hover:text-primary transition-colors"
                          >
                            {t(s.titleKey)}
                          </Link>
                        ))}
                      </div>
                      <Link
                        to="/services"
                        className="block px-5 py-2.5 text-sm font-semibold text-secondary border-t border-border bg-surface hover:bg-muted transition-colors"
                      >
                        {t("cta.browseServices")} →
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ) : (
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
            ),
          )}
        </nav>

        <div className="hidden xl:flex items-center gap-3">
          <ThemeToggle />
          <LanguageSwitcher />
          <Button asChild size="sm">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-4 w-4" /> {t("cta.engineer")}
            </a>
          </Button>
        </div>

        <div className="xl:hidden flex items-center gap-1">
          <Button asChild size="sm" variant="outline" className="h-9 px-3 rounded-full">
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <MessageCircle className="h-4 w-4" />
            </a>
          </Button>
          <button
            className={cn(
              "ml-1 inline-flex h-10 w-10 items-center justify-center rounded-full transition-colors",
              open ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/80",
            )}
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu — full-screen drawer */}
      <div
        className={cn(
          "xl:hidden fixed inset-0 top-20 z-40 transition-opacity duration-200",
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none",
        )}
        aria-hidden={!open}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-foreground/30 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />

        {/* Panel */}
        <div
          className={cn(
            "absolute inset-x-0 top-0 bg-background border-b border-border shadow-2xl",
            "max-h-[calc(100vh-5rem)] overflow-y-auto overscroll-contain",
            "transition-transform duration-300 ease-out",
            open ? "translate-y-0" : "-translate-y-4",
          )}
        >
          <div className="container-zs py-5 flex flex-col gap-5">
            {/* Primary nav */}
            <nav className="flex flex-col gap-1">
              {NAV.map((item) => {
                const Icon = item.icon;
                if (item.hasMenu) {
                  return (
                    <div key={item.to} className="flex flex-col">
                      <button
                        type="button"
                        onClick={() => setServicesOpen((v) => !v)}
                        className={cn(
                          "flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl text-base font-medium transition-colors",
                          location.pathname.startsWith("/services")
                            ? "text-primary bg-primary/10"
                            : "text-foreground/85 hover:bg-muted",
                        )}
                        aria-expanded={servicesOpen}
                      >
                        <span className="flex items-center gap-3">
                          <Icon className="h-5 w-5 opacity-70" />
                          {item.label}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform",
                            servicesOpen && "rotate-180",
                          )}
                        />
                      </button>

                      {servicesOpen && (
                        <div className="mt-1 ml-4 pl-4 border-l-2 border-primary/20 flex flex-col gap-0.5 animate-fade-in">
                          <NavLink
                            to="/services"
                            end
                            className={({ isActive }) =>
                              cn(
                                "px-3 py-2 rounded-lg text-sm flex items-center justify-between",
                                isActive
                                  ? "text-primary font-semibold bg-primary/8"
                                  : "text-foreground/70 hover:bg-muted",
                              )
                            }
                          >
                            <span>{t("cta.browseServices")}</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </NavLink>
                          {SERVICES.map((s) => (
                            <NavLink
                              key={s.slug}
                              to={`/services/${s.slug}`}
                              className={({ isActive }) =>
                                cn(
                                  "px-3 py-2 rounded-lg text-sm",
                                  isActive
                                    ? "text-primary bg-primary/8 font-semibold"
                                    : "text-foreground/70 hover:bg-muted",
                                )
                              }
                            >
                              {t(s.titleKey)}
                            </NavLink>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-3 px-4 py-3.5 rounded-xl text-base font-medium transition-colors",
                        isActive
                          ? "text-primary bg-primary/10"
                          : "text-foreground/85 hover:bg-muted",
                      )
                    }
                  >
                    <Icon className="h-5 w-5 opacity-70" />
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>

            {/* Quick contact actions */}
            <div className="rounded-2xl border border-border bg-surface p-4 flex flex-col gap-3">
              <p className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                {t("cta.engineer")}
              </p>
              <div className="grid grid-cols-3 gap-2">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-1.5 py-3 rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span className="text-xs font-semibold">WhatsApp</span>
                </a>
                <a
                  href={PHONE_URL}
                  className="flex flex-col items-center gap-1.5 py-3 rounded-xl bg-background border border-border hover:bg-muted transition-colors"
                >
                  <Phone className="h-5 w-5 text-primary" />
                  <span className="text-xs font-semibold">Call</span>
                </a>
                <a
                  href={EMAIL_URL}
                  className="flex flex-col items-center gap-1.5 py-3 rounded-xl bg-background border border-border hover:bg-muted transition-colors"
                >
                  <Mail className="h-5 w-5 text-primary" />
                  <span className="text-xs font-semibold">Email</span>
                </a>
              </div>
              <div className="flex flex-col gap-1 text-xs text-muted-foreground pt-1">
                <span className="flex items-center gap-2">
                  <Phone className="h-3 w-3" /> {PHONE_DISPLAY}
                </span>
                <span className="flex items-center gap-2">
                  <Mail className="h-3 w-3" /> {EMAIL}
                </span>
              </div>
            </div>

            {/* Settings row */}
            <div className="flex items-center justify-between pt-1 pb-2">
              <span className="text-xs font-medium text-muted-foreground">
                Theme & language
              </span>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <LanguageSwitcher />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
