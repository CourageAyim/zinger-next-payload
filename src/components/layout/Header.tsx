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

        <div className="xl:hidden flex items-center gap-2">
          <ThemeToggle />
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
        <div className="xl:hidden bg-background border-t border-border max-h-[calc(100vh-5rem)] overflow-y-auto">
          <div className="container-zs py-6 flex flex-col gap-1">
            {NAV.map((item) =>
              item.hasMenu ? (
                <div key={item.to} className="flex flex-col">
                  <NavLink
                    to={item.to}
                    end
                    className={({ isActive }) =>
                      cn(
                        "px-4 py-3 rounded-lg text-base font-medium",
                        isActive ? "text-primary bg-primary/10" : "text-foreground/80 hover:bg-muted",
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                  <div className="ml-3 pl-3 border-l border-border my-1 flex flex-col gap-0.5">
                    {SERVICES.map((s) => (
                      <NavLink
                        key={s.slug}
                        to={`/services/${s.slug}`}
                        className={({ isActive }) =>
                          cn(
                            "px-3 py-2 rounded-md text-sm",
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
                </div>
              ) : (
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
              ),
            )}
            <Button asChild className="mt-3">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4" /> {t("cta.engineer")}
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
