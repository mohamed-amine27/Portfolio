"use client";

// Expertise — the former "Competencies" block, now the five domains of the
// profile. On desktop the block is pinned: scrolling walks through the
// domains and the WebGL constellation (anchored to #expertise-stage) lights
// the matching cluster. On mobile it is a plain readable list.

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocale } from "@/lib/i18n";
import { sceneState } from "@/lib/sceneState";
import { CLUSTER_COLORS } from "./three/AgentScene";

gsap.registerPlugin(ScrollTrigger);

function ClustersFallback({ active }: { active: number }) {
  return (
    <svg viewBox="0 0 400 400" className="webgl-fallback absolute inset-0 h-full w-full" aria-hidden="true">
      {CLUSTER_COLORS.map((c, i) => {
        const a = -Math.PI / 2 + (i / 5) * Math.PI * 2;
        const x = Math.round(200 + Math.cos(a) * 130);
        const y = Math.round(200 + Math.sin(a) * 130); // SVG y grows downward: index 0 on top
        const on = active === i;
        return (
          <g key={i} opacity={active < 0 || on ? 1 : 0.35}>
            <line x1="200" y1="200" x2={x} y2={y} stroke={c} strokeOpacity="0.5" />
            <circle cx={x} cy={y} r={on ? 26 : 18} fill={c} opacity="0.18" />
            <circle cx={x} cy={y} r={on ? 9 : 6} fill={c} />
          </g>
        );
      })}
      <circle cx="200" cy="200" r="30" fill="#3d7bff" opacity="0.35" />
      <circle cx="200" cy="200" r="5" fill="#fff" />
    </svg>
  );
}

export default function Competencies() {
  const { t } = useLocale();
  const domains = t.expertise.domains;
  const [active, setActive] = useState(0);
  const pinRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const el = pinRef.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const st = ScrollTrigger.create({
        trigger: el,
        start: "top top+=80",
        end: () => `+=${window.innerHeight * 2.4}`,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const i = Math.min(4, Math.floor(self.progress * 5));
          sceneState.activeCluster = i;
          setActive(i);
        },
        onLeave: () => (sceneState.activeCluster = -1),
        onLeaveBack: () => (sceneState.activeCluster = -1),
      });
      triggerRef.current = st;
      return () => {
        triggerRef.current = null;
        st.kill();
      };
    });
    return () => mm.revert();
  }, []);

  // Clicking a domain scrolls to its slice of the pinned range.
  const go = (i: number) => {
    const st = triggerRef.current;
    if (!st) {
      setActive(i);
      return;
    }
    const y = st.start + ((i + 0.5) / 5) * (st.end - st.start);
    window.scrollTo({ top: y, behavior: "smooth" });
  };

  return (
    <div ref={pinRef} className="grid grid-cols-1 gap-10 lg:min-h-[calc(100vh-140px)] lg:grid-cols-[1fr_1fr] lg:items-center">
      <ol className="flex flex-col">
        {domains.map((d, i) => {
          const on = active === i;
          return (
            <li key={d.name} className="border-t border-border last:border-b">
              <button
                onClick={() => go(i)}
                aria-current={on ? "true" : undefined}
                className="group flex w-full items-baseline gap-4 py-4 text-left"
              >
                <span
                  className="h-2.5 w-2.5 shrink-0 translate-y-[-2px] rounded-full transition-transform"
                  style={{ background: CLUSTER_COLORS[i], boxShadow: on ? `0 0 14px ${CLUSTER_COLORS[i]}` : "none", transform: on ? "scale(1.4)" : "scale(1)" }}
                />
                <span className={`font-display text-xl font-bold transition-colors sm:text-2xl ${on ? "text-text" : "text-muted group-hover:text-text"}`}>
                  {d.name}
                </span>
              </button>
              {/* Expanded on mobile; only the active one on desktop. */}
              <div className={`pb-5 pl-[1.65rem] ${on ? "block" : "block lg:hidden"}`}>
                <p className="max-w-[52ch] text-[15px] text-text">{d.pitch}</p>
                <ul className="mt-3 space-y-1.5">
                  {d.proofs.map((p) => (
                    <li key={p} className="text-sm text-muted">
                      <span className="mr-2 text-primary-2">▹</span>
                      {p}
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {d.tools.map((tool) => (
                    <span key={tool} className="chip">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="relative hidden lg:block">
        <div id="expertise-stage" className="relative mx-auto aspect-square w-full max-w-[520px]">
          <ClustersFallback active={active} />
        </div>
      </div>
    </div>
  );
}
