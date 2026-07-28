"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { cn } from "@/lib/utils";

interface Props {
  variant?: "light" | "dark";
  className?: string;
}

export default function ThemeToggle({ variant = "light", className }: Props) {
  const { theme, toggle } = useTheme();
  const isDarkSurface = variant === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors",
        isDarkSurface
          ? "border-white/20 bg-white/5 text-white/80 hover:text-white hover:bg-white/10"
          : "border-border bg-background text-foreground/70 hover:text-foreground hover:bg-muted",
        className,
      )}
    >
      {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}
