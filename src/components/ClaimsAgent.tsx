"use client";

// The claims agent (in development): a linear LangGraph pipeline, in visual
// contrast with MOKAI's radial orchestration. Scrolling through the section
// moves a "claim" along the chain in the WebGL scene (#claims-stage). The
// HTML flow below is the canonical, accessible version.

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShieldCheck } from "lucide-react";
import { useLocale } from "@/lib/i18n";
import { sceneState } from "@/lib/sceneState";

gsap.registerPlugin(ScrollTrigger);

function ChainFallback() {
  const xs = [60, 150, 240, 330, 420];
  return (
    <svg viewBox="0 0 480 200" className="webgl-fallback absolute inset-0 h-full w-full" aria-hidden="true">
      <line x1="10" y1="110" x2="420" y2="110" stroke="#6a5bd6" strokeOpacity="0.5" />
      <line x1="330" y1="110" x2="375" y2="50" stroke="#ffffff" strokeOpacity="0.4" strokeDasharray="3 4" />
      <line x1="375" y1="50" x2="420" y2="110" stroke="#ffffff" strokeOpacity="0.4" strokeDasharray="3 4" />
      {xs.map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="110" r={i === 0 ? 18 : 12} fill={i === 0 ? "#9fe3ff" : "#6a5bd6"} opacity="0.2" />
          <circle cx={x} cy="110" r={i === 0 ? 7 : 5} fill={i === 0 ? "#9fe3ff" : "#6a5bd6"} />
        </g>
      ))}
      <circle cx="375" cy="50" r="6" fill="#ffffff" />
    </svg>
  );
}

export default function ClaimsAgent() {
  const { t } = useLocale();
  const c = t.claims;
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 75%",
        end: "bottom 45%",
        scrub: true,
        onUpdate: (self) => (sceneState.chainProgress = self.progress),
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root}>
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-amber/40 bg-amber/10 px-3 py-1 font-mono text-[11px] text-amber">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber" />
          {c.status}
        </span>
        <span className="font-mono text-[11px] text-dim">LangGraph</span>
      </div>

      <div id="claims-stage" className="relative mx-auto mb-10 hidden aspect-[2.4/1] w-full max-w-[820px] md:block">
        <ChainFallback />
      </div>

      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {c.flow.map((s, i) => {
          const building = s.state === "building";
          return (
            <li key={s.name} className={`card relative p-4 ${building ? "border-gradient" : ""}`}>
              <div className="mb-2 flex items-center justify-between">
                <span className="font-display text-2xl font-bold text-dim">{i + 1}</span>
                <span className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${building ? "border-primary/50 text-primary-2" : "border-border text-dim"}`}>
                  {c.legend[s.state]}
                </span>
              </div>
              <div className="font-display text-[15px] font-bold">{s.name}</div>
              <p className="mt-1 text-[13px] leading-snug text-muted">{s.text}</p>
            </li>
          );
        })}
      </ol>

      <p className="mt-5 flex items-center gap-2 text-sm text-muted">
        <ShieldCheck size={16} className="shrink-0 text-primary-2" />
        {c.human}
      </p>
    </div>
  );
}
