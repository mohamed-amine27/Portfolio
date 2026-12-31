"use client";

// Professional experience: the three internships, most recent first. The
// WebGL scene draws an ascending trajectory anchored to #experience-stage;
// the internship in view lights its milestone (sceneState.activeExperience).

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocale } from "@/lib/i18n";
import { sceneState } from "@/lib/sceneState";
import { TRAJ_COLORS } from "./three/AgentScene";

gsap.registerPlugin(ScrollTrigger);

function TrajectoryFallback({ active }: { active: number }) {
  // milestones: index 0 = most recent (top right)
  const m = [
    [340, 70],
    [210, 190],
    [80, 300],
  ];
  return (
    <svg viewBox="0 0 400 360" className="webgl-fallback absolute inset-0 h-full w-full" aria-hidden="true">
      <path d="M40 330 C 120 290, 160 230, 210 190 S 300 100, 370 50" fill="none" stroke="#5b6bd6" strokeOpacity="0.45" strokeWidth="1.5" />
      {m.map(([x, y], i) => (
        <g key={i} opacity={active === i ? 1 : 0.55}>
          <circle cx={x} cy={y} r={active === i ? 28 : 18} fill={TRAJ_COLORS[i]} opacity="0.2" />
          <circle cx={x} cy={y} r={[10, 8, 6][i]} fill={TRAJ_COLORS[i]} />
        </g>
      ))}
    </svg>
  );
}

export default function Experience() {
  const { t } = useLocale();
  const items = t.experience.items;
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>("[data-exp]").forEach((card, i) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top 60%",
          end: "bottom 60%",
          onToggle: (self) => {
            if (!self.isActive) return;
            sceneState.activeExperience = i;
            setActive(i);
          },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.15fr_0.85fr]">
      <ol ref={listRef} className="relative flex flex-col gap-6 pl-8">
        <span aria-hidden="true" className="absolute bottom-2 left-[9px] top-2 w-px bg-gradient-to-b from-[#9fe3ff] via-primary to-secondary opacity-50" />
        {items.map((it, i) => {
          const on = active === i;
          return (
            <li key={`${it.company}-${it.period}`} data-exp className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-8 top-7 h-[19px] w-[19px] rounded-full border-2 bg-bg transition-shadow"
                style={{ borderColor: TRAJ_COLORS[i], boxShadow: on ? `0 0 16px ${TRAJ_COLORS[i]}` : "none" }}
              />
              <article className="card p-6 sm:p-7" style={{ borderColor: on ? `${TRAJ_COLORS[i]}66` : undefined }}>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-dim">
                  <span style={{ color: TRAJ_COLORS[i] }}>{it.period}</span>
                  <span className="rounded-full border border-border px-2 py-0.5">{it.kind}</span>
                </div>
                <h3 className="mt-3 font-display text-[1.7rem] font-bold leading-tight">{it.company}</h3>
                <div className="text-[15px] font-medium text-secondary-2">{it.role}</div>
                <p className="mt-4 max-w-[60ch] text-[15.5px] leading-relaxed text-text">{it.mission}</p>

                <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
                  {it.results.map((r) => (
                    <div key={r.label}>
                      <dd className="font-display text-2xl font-bold text-gradient">{r.value}</dd>
                      <dt className="font-mono text-[10.5px] text-dim">{r.label}</dt>
                    </div>
                  ))}
                </dl>

                <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
                  {it.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5 text-[14px] leading-relaxed text-muted">
                      <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-primary-2" />
                      {b}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {it.stack.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </article>
            </li>
          );
        })}
      </ol>

      <div className="hidden lg:block">
        <div className="sticky top-24">
          <div id="experience-stage" className="relative mx-auto aspect-[1/0.9] w-full max-w-[460px]">
            <TrajectoryFallback active={active} />
          </div>
          <p className="mt-3 text-center">
            <span className="font-display text-xl font-bold" style={{ color: TRAJ_COLORS[active] }}>
              {items[active].company}
            </span>
            <span className="ml-2 font-mono text-[11px] text-dim">{items[active].period}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
