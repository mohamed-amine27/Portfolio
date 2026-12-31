"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLocale } from "@/lib/i18n";

const TONE: Record<string, string> = {
  dim: "var(--text-dim)",
  ok: "var(--primary)",
  warn: "var(--amber)",
  accent: "var(--secondary)",
};

export default function Terminal() {
  const { t } = useLocale();
  const LINES = useMemo(
    () => t.mokai.terminal.map((l) => ({ prompt: l.prompt, text: l.text, color: l.tone ? TONE[l.tone] : undefined })),
    [t]
  );
  const [visibleLines, setVisibleLines] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) {
      // Client-only check (matchMedia) can't move to a lazy initializer.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setVisibleLines(LINES.length);
      return;
    }

    let cancelled = false;

    const run = async () => {
      setVisibleLines(0);
      for (let i = 0; i < LINES.length; i++) {
        if (cancelled) return;
        const full = LINES[i].text;
        for (let c = 1; c <= full.length; c++) {
          if (cancelled) return;
          setCharCount(c);
          await new Promise((r) => setTimeout(r, 14));
        }
        setVisibleLines((v) => v + 1);
        setCharCount(0);
        await new Promise((r) => setTimeout(r, 220));
      }
      await new Promise((r) => setTimeout(r, 1800));
      if (!cancelled) {
        setVisibleLines(0);
        run();
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, [LINES]);

  return (
    <div className="card border-gradient overflow-hidden">
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#f0574f]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#f0b93f]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#3fc76e]" />
        <span className="font-mono text-[11px] text-dim ml-2">
          {t.mokai.terminalTitle}
        </span>
      </div>
      <div
        ref={containerRef}
        className="font-mono text-[12.5px] leading-relaxed p-5 min-h-[240px]"
      >
        {LINES.slice(0, visibleLines).map((l, i) => (
          <div key={i} style={{ color: l.color ?? "var(--text)" }}>
            {l.prompt && <span className="text-secondary mr-2">{l.prompt}</span>}
            {l.text}
          </div>
        ))}
        {visibleLines < LINES.length && (
          <div style={{ color: LINES[visibleLines]?.color ?? "var(--text)" }}>
            {LINES[visibleLines]?.prompt && (
              <span className="text-secondary mr-2">
                {LINES[visibleLines].prompt}
              </span>
            )}
            {LINES[visibleLines]?.text.slice(0, charCount)}
            <span className="animate-pulse">▊</span>
          </div>
        )}
      </div>
    </div>
  );
}
