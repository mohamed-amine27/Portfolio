"use client";

// "One profile, four roles". The WebGL scene draws a tetrahedron anchored to
// #roles-stage: each vertex is a role, the core is the same profile. Hovering,
// focusing or scrolling a role lights its vertex (sceneState.activeRole).

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/lib/i18n";
import { sceneState } from "@/lib/sceneState";
import { ROLE_COLORS } from "./three/AgentScene";

gsap.registerPlugin(ScrollTrigger);

// 2D tetrahedron (shown without WebGL).
function RolesFallback({ active }: { active: number }) {
  const pts = [
    [200, 70],
    [80, 300],
    [320, 300],
    [200, 215],
  ];
  const edges = [
    [0, 1],
    [0, 2],
    [0, 3],
    [1, 2],
    [1, 3],
    [2, 3],
  ];
  return (
    <svg viewBox="0 0 400 380" className="webgl-fallback absolute inset-0 h-full w-full" aria-hidden="true">
      {edges.map(([a, b]) => (
        <line
          key={`${a}${b}`}
          x1={pts[a][0]}
          y1={pts[a][1]}
          x2={pts[b][0]}
          y2={pts[b][1]}
          stroke="#7c8cff"
          strokeOpacity={active < 0 || a === active || b === active ? 0.6 : 0.18}
        />
      ))}
      {pts.map(([x, y], i) => (
        <g key={i} opacity={active < 0 || active === i ? 1 : 0.45}>
          <circle cx={x} cy={y} r={active === i ? 26 : 18} fill={ROLE_COLORS[i]} opacity="0.2" />
          <circle cx={x} cy={y} r={active === i ? 9 : 6} fill={ROLE_COLORS[i]} />
        </g>
      ))}
    </svg>
  );
}

export default function RoleFit() {
  const { t } = useLocale();
  const roles = t.roles;
  const ui = t.roleUi;
  const [active, setActive] = useState(-1);
  const listRef = useRef<HTMLDivElement>(null);

  const select = (i: number) => {
    sceneState.activeRole = i;
    setActive(i);
  };

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const blocks = el.querySelectorAll<HTMLElement>("[data-role]");
      const triggers = Array.from(blocks).map((b, i) =>
        ScrollTrigger.create({
          trigger: b,
          start: "top 62%",
          end: "bottom 62%",
          onToggle: (self) => self.isActive && select(i),
        })
      );
      return () => triggers.forEach((tr) => tr.kill());
    });
    return () => {
      mm.revert();
      sceneState.activeRole = -1;
    };
  }, []);

  const current = active >= 0 ? roles[active] : null;

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr]">
      <div className="hidden lg:block">
        <div className="sticky top-24">
          <div id="roles-stage" className="relative mx-auto aspect-square w-full max-w-[480px]">
            <RolesFallback active={active} />
          </div>
          <p className="mt-2 text-center font-display text-2xl font-bold" style={{ color: current ? ROLE_COLORS[active] : undefined }}>
            {current ? current.role : <span className="font-mono text-[12px] font-normal text-dim">{ui.hint}</span>}
          </p>
        </div>
      </div>

      <div ref={listRef} className="flex flex-col gap-4">
        {roles.map((r, i) => {
          const on = active === i;
          return (
            <article
              key={r.role}
              data-role
              tabIndex={0}
              onMouseEnter={() => select(i)}
              onFocus={() => select(i)}
              className={`card relative overflow-hidden p-6 outline-none transition-[border-color,transform] duration-300 sm:p-7 ${on ? "lg:-translate-x-1" : ""}`}
              style={{ borderColor: on ? ROLE_COLORS[i] : undefined }}
            >
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-[3px] transition-opacity" style={{ background: ROLE_COLORS[i], opacity: on ? 1 : 0.35 }} />
              <h3 className="font-display text-2xl font-bold">{r.role}</h3>

              <div className="mt-4 font-mono text-[11px] text-dim">{ui.deliver}</div>
              <p className="mt-1 max-w-[56ch] text-[15.5px] leading-relaxed text-text">{r.pitch}</p>

              <div className="mt-5 font-mono text-[11px] text-dim">{ui.evidence}</div>
              <ul className="mt-2 space-y-2">
                {r.proofs.map((p) => (
                  <li key={p} className="flex gap-2.5 text-[14px] leading-snug text-muted">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: ROLE_COLORS[i] }} />
                    {p}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-border pt-4">
                {r.tools.map((tool) => (
                  <span key={tool} className="chip">
                    {tool}
                  </span>
                ))}
                <span className="ml-auto flex flex-wrap gap-3">
                  {r.projects.map((slug) => {
                    const p = t.projects.find((x) => x.slug === slug);
                    if (!p) return null;
                    return (
                      <a key={slug} href={`#project-${slug}`} className="inline-flex items-center gap-1 font-mono text-[11px] text-primary-2 hover:underline">
                        {p.title} <ArrowUpRight size={11} />
                      </a>
                    );
                  })}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
