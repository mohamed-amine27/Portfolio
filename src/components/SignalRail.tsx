"use client";

// The signal rail: a vertical line on the left edge (wide screens) that fills
// as the visitor scrolls, with one node per section. It replaces the
// per-section eyebrow labels: it says where you are, and each node is a link.

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocale } from "@/lib/i18n";

gsap.registerPlugin(ScrollTrigger);

export default function SignalRail() {
  const { t } = useLocale();
  const fill = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState("");
  const items = [{ href: "#top", label: t.hero.role }, ...t.nav.links];

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (fill.current) {
        gsap.fromTo(
          fill.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 0.6 },
          }
        );
      }
      items.forEach((it) => {
        const el = document.querySelector(it.href);
        if (!el) return;
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          // Computed after the pinned sections add their spacing.
          refreshPriority: -1,
          onToggle: (self) => self.isActive && setActive(it.href),
        });
      });
    });
    // Recompute once fonts, images and pins have settled.
    const settle = () => ScrollTrigger.refresh();
    window.addEventListener("load", settle);
    document.fonts?.ready.then(settle);
    return () => {
      window.removeEventListener("load", settle);
      ctx.revert();
    };
    // Section ids are stable; labels change with the language only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <nav aria-label="Progression" className="pointer-events-none fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 xl:block">
      <div className="relative flex flex-col gap-7 py-1">
        <span aria-hidden="true" className="absolute left-[5px] top-0 h-full w-px bg-border" />
        <span ref={fill} aria-hidden="true" className="absolute left-[5px] top-0 h-full w-px origin-top bg-gradient-to-b from-primary to-secondary" />
        {items.map((it) => {
          const on = active === it.href;
          return (
            <a key={it.href} href={it.href} className="group pointer-events-auto relative flex items-center gap-3" aria-current={on ? "true" : undefined}>
              <span
                className={`relative z-10 h-[11px] w-[11px] rounded-full border transition-all ${
                  on ? "border-primary bg-primary shadow-[0_0_12px_var(--primary)]" : "border-border bg-bg group-hover:border-primary"
                }`}
              />
              <span
                className={`font-mono text-[11px] transition-all ${
                  on ? "translate-x-0 text-text opacity-100" : "-translate-x-1 text-muted opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                }`}
              >
                {it.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
