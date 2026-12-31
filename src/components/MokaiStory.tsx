"use client";

// MOKAI, told as a pinned 8-step story covering all 11 agents (a real
// sequence, so it is numbered). Scroll progress drives sceneState.storyStep
// (0..8); the WebGL scene lights the agents of the current step. The SVG
// architecture diagram stays as the 2D view on mobile and without WebGL.

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocale } from "@/lib/i18n";
import { sceneState } from "@/lib/sceneState";
import { DOMAIN_COLOR, SCENE_AGENTS } from "./three/AgentScene";
import ArchitectureDiagram from "./ArchitectureDiagram";
import Terminal from "./Terminal";

gsap.registerPlugin(ScrollTrigger);

const AGENT_BY_ID = Object.fromEntries(SCENE_AGENTS.map((a) => [a.id, a]));

export default function MokaiStory() {
  const { t, locale } = useLocale();
  const steps = t.story.steps;
  const n = steps.length;
  const [progress, setProgress] = useState(0); // 0..n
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
        end: () => `+=${window.innerHeight * 4}`,
        pin: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const p = Math.min(n - 0.001, self.progress * n);
          sceneState.storyStep = p;
          setProgress(p);
        },
      });
      triggerRef.current = st;
      return () => {
        triggerRef.current = null;
        st.kill();
      };
    });
    return () => mm.revert();
  }, [n]);

  const go = (i: number) => {
    const st = triggerRef.current;
    if (!st) return;
    window.scrollTo({ top: st.start + ((i + 0.5) / n) * (st.end - st.start), behavior: "smooth" });
  };

  const current = Math.floor(progress);
  const orchestratorLabel = locale === "fr" ? "Orchestrateur" : "Orchestrator";
  const developerLabel = locale === "fr" ? "Développeur" : "Developer";

  return (
    <div>
      <div ref={pinRef} className="grid grid-cols-1 gap-8 lg:min-h-[calc(100vh-120px)] lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <ol className="flex flex-col">
          {steps.map((s, i) => {
            const on = current === i;
            const done = progress >= i + 1;
            const fill = Math.min(1, Math.max(0, progress - i));
            return (
              <li key={s.title} className="relative">
                <button onClick={() => go(i)} className="group grid w-full grid-cols-[2rem_1fr] gap-3 rounded-lg px-2 py-2 text-left transition-colors hover:bg-panel/40">
                  <span className={`font-display text-xl font-bold leading-7 transition-colors ${on ? "text-gradient" : done ? "text-muted" : "text-dim"}`}>{i + 1}</span>
                  <span className="min-w-0">
                    <span className={`block font-display text-[15px] font-bold leading-7 sm:text-base ${on ? "text-text" : "text-muted"}`}>{s.title}</span>
                    {/* Detail: always on mobile, only the active step on desktop. */}
                    <span className={`${on ? "block" : "block lg:hidden"} pb-2`}>
                      <span className="mt-1 block text-[13.5px] leading-relaxed text-muted">{s.text}</span>
                      <span className="mt-2.5 flex flex-wrap gap-1.5">
                        {s.agents.length > 0
                          ? s.agents.map((id) => {
                              const ag = AGENT_BY_ID[id];
                              if (!ag) return null;
                              const c = DOMAIN_COLOR[ag.domain];
                              return (
                                <span key={id} className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] text-text" style={{ borderColor: `${c}66` }}>
                                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: c, boxShadow: `0 0 6px ${c}` }} />
                                  {ag.label}
                                  <span className="text-dim">· {t.mokai.agents[id]}</span>
                                </span>
                              );
                            })
                          : (
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/40 px-2.5 py-0.5 font-mono text-[10.5px] text-primary-2">
                                {i === 3 ? developerLabel : orchestratorLabel}
                              </span>
                            )}
                      </span>
                    </span>
                    <span className="mt-1 hidden h-[2px] w-full overflow-hidden rounded bg-border lg:block">
                      <span className="block h-full bg-gradient-brand" style={{ width: `${fill * 100}%` }} />
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="relative">
          {/* 3D anchor on desktop with WebGL */}
          <div id="mokai-stage" className="relative mx-auto hidden aspect-square w-full max-w-[560px] lg:block" />
          {/* 2D architecture: mobile, or desktop without WebGL */}
          <div className="mokai-2d lg:absolute lg:inset-0 lg:flex lg:items-center">
            <div className="w-full">
              <p className="mb-2 font-mono text-[11px] text-dim">{t.story.diagramNote}</p>
              <ArchitectureDiagram />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12">
        <Terminal />
      </div>
    </div>
  );
}
