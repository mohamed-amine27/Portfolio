"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/lib/theme-provider";
import { useLocale } from "@/lib/i18n";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const { t } = useLocale();
  return (
    <button
      onClick={toggle}
      aria-label={t.nav.themeLabel}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition-colors hover:text-primary hover:border-primary"
    >
      {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
    </button>
  );
}
