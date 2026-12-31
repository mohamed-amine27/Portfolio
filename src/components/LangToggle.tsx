"use client";

import { useLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/data";

const OPTIONS: Locale[] = ["fr", "en"];

export default function LangToggle() {
  const { locale, setLocale, t } = useLocale();
  return (
    <div role="group" aria-label={t.nav.switchLabel} className="flex h-9 items-center rounded-full border border-border p-0.5 font-mono text-[11px]">
      {OPTIONS.map((l) => (
        <button
          key={l}
          onClick={() => setLocale(l)}
          aria-pressed={locale === l}
          lang={l}
          className={`h-full rounded-full px-2.5 transition-colors ${
            locale === l ? "bg-gradient-brand text-white" : "text-muted hover:text-text"
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
