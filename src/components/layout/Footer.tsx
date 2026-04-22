import { Link } from "react-router-dom";
import { Zap, Linkedin, Twitter, Github, Mail } from "lucide-react";

const COLS = [
  {
    title: "Company",
    links: [
      { to: "/about", label: "About Us" },
      { to: "/portfolio", label: "Portfolio" },
      { to: "/blog", label: "Insights" },
      { to: "/contact", label: "Contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { to: "/services", label: "Software Development" },
      { to: "/services", label: "DevOps & Cloud" },
      { to: "/services", label: "Digital Solutions" },
      { to: "/services", label: "Consulting" },
    ],
  },
  {
    title: "Industries",
    links: [
      { to: "/industries", label: "Fintech" },
      { to: "/industries", label: "Healthcare" },
      { to: "/industries", label: "E-commerce" },
      { to: "/industries", label: "SaaS & Startups" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white/80">
      <div className="container-zs py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-cta text-white">
                <Zap className="h-4.5 w-4.5" strokeWidth={2.5} />
              </span>
              <span className="text-lg font-bold text-white">
                Zinger<span className="text-cyan">Systems</span>
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed max-w-sm text-white/65">
              We help teams ship better software faster — combining engineering excellence,
              DevOps automation, and modern digital experiences.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Linkedin, Twitter, Github, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-primary hover:border-primary transition-colors"
                  aria-label="Social"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {COLS.map((col) => (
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
            <h4 className="text-white text-sm font-semibold uppercase tracking-wider mb-5">Contact</h4>
            <ul className="space-y-3 text-sm text-white/65">
              <li>hello@zingersystems.com</li>
              <li>+1 (555) 010-2024</li>
              <li>Remote-first · Worldwide</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} Zinger Systems. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-white/50">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
