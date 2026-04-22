import { Globe } from "lucide-react";
import { useLang } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

interface Props {
  variant?: "light" | "dark";
  className?: string;
}

export default function LanguageSwitcher({ variant = "light", className }: Props) {
  const { lang, setLang } = useLang();

  const isDark = variant === "dark";

  const base =
    "inline-flex items-center rounded-full border text-xs font-semibold tracking-wide overflow-hidden";
  const wrap = isDark
    ? "border-white/20 bg-white/5"
    : "border-border bg-background";

  const btnBase = "px-2.5 py-1 transition-colors";
  const activeCls = isDark
    ? "bg-cyan text-primary"
    : "bg-primary text-primary-foreground";
  const idleCls = isDark
    ? "text-white/70 hover:text-white"
    : "text-foreground/60 hover:text-foreground";

  return (
    <div className={cn(base, wrap, className)} role="group" aria-label="Language">
      <span className={cn("pl-2.5 pr-1", isDark ? "text-white/60" : "text-foreground/50")}>
        <Globe className="h-3.5 w-3.5" />
      </span>
      {(["en", "fr"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={cn(btnBase, lang === code ? activeCls : idleCls)}
        >
          {code.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
