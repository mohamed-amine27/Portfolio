"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useLocale } from "@/lib/i18n";

// The 11 MOKAI agents, grouped by the 4 domains used in the CV.
type Domain = "quality" | "architecture" | "deps" | "interaction";

const DOMAINS: { id: Domain; label: string; color: string }[] = [
  { id: "quality", label: "Qualité du code · 6", color: "var(--primary-2)" },
  { id: "architecture", label: "Architecture · 2", color: "var(--secondary-2)" },
  { id: "deps", label: "Dépendances · 1", color: "var(--amber)" },
  { id: "interaction", label: "Interaction & surveillance · 2", color: "#3fc7a0" },
];

const AGENTS: { id: string; label: string; role: string; domain: Domain; auto?: boolean }[] = [
  { id: "sonar", label: "SonarQube", role: "analyse statique", domain: "quality", auto: true },
  { id: "compliance", label: "Compliance", role: "RGPD / PCI-DSS", domain: "quality", auto: true },
  { id: "testgen", label: "Test Gen", role: "tests unitaires", domain: "quality" },
  { id: "doc", label: "Doc", role: "documentation", domain: "quality" },
  { id: "gen", label: "Code Gen", role: "multi-fichiers", domain: "quality" },
  { id: "fix", label: "Fix", role: "correction + .bak", domain: "quality" },
  { id: "arch", label: "Architecture", role: "cycles, couplage", domain: "architecture", auto: true },
  { id: "diff", label: "Semantic Diff", role: "tree-sitter + LLM", domain: "architecture" },
  { id: "deps", label: "Dep Risk", role: "OSV.dev, score", domain: "deps", auto: true },
  { id: "watcher", label: "Watcher", role: "suivi en direct", domain: "interaction" },
  { id: "interviewer", label: "Interviewer", role: "dialogue dév.", domain: "interaction" },
];

const W = 680;
const H = 520;
const CX = W / 2;
const CY = H / 2 - 6;
const R = 200;

const placed = AGENTS.map((a, i) => {
  const angle = -Math.PI / 2 + (i / AGENTS.length) * Math.PI * 2;
  return { ...a, x: CX + R * Math.cos(angle), y: CY + R * Math.sin(angle) };
});

const colorOf = (d: Domain) => DOMAINS.find((x) => x.id === d)!.color;

export default function ArchitectureDiagram() {
  const { t, locale } = useLocale();
  const m = t.mokai;
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!svgRef.current) return;
    const paths = svgRef.current.querySelectorAll<SVGPathElement>(".arch-edge");
    const nodes = svgRef.current.querySelectorAll<SVGGElement>(".arch-node");
    const pulses = svgRef.current.querySelectorAll<SVGCircleElement>(".arch-pulse");

    if (reduceMotion) {
      paths.forEach((p) => p.setAttribute("stroke-dashoffset", "0"));
      return;
    }

    const ctx = gsap.context(() => {
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2 });
      tl.to(paths, { strokeDashoffset: 0, duration: 0.9, stagger: 0.07, ease: "power2.out" });
      tl.from(
        nodes,
        { opacity: 0, scale: 0.85, transformOrigin: "center", duration: 0.35, stagger: 0.05, ease: "back.out(2)" },
        "-=0.9"
      );
      tl.fromTo(
        pulses,
        { opacity: 0.9, attr: { r: 6 } },
        { opacity: 0, attr: { r: 30 }, duration: 1.2, stagger: 0.15, ease: "power1.out" }
      );
      tl.to({}, { duration: 1.2 });
      tl.to(paths, { strokeDashoffset: (_i, t) => t.getTotalLength(), duration: 0.5 });
    }, svgRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="card border-gradient overflow-x-auto p-6">
      <div className="mb-4 flex flex-wrap gap-x-5 gap-y-2">
        {DOMAINS.map((d) => (
          <span key={d.id} className="flex items-center gap-2 font-mono text-[11px] text-muted">
            <span className="h-2 w-2 rounded-full" style={{ background: d.color, boxShadow: `0 0 6px ${d.color}` }} />
            {m.domains[d.id]}
          </span>
        ))}
        <span className="flex items-center gap-2 font-mono text-[11px] text-muted">
          <span className="h-2 w-4 rounded-sm border border-dashed border-muted" />
          {m.autoLegend}
        </span>
      </div>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${W} ${H}`}
        className="w-full min-w-[560px]"
        role="img"
        aria-label={m.diagramLabel}
      >
        <circle
          cx={CX}
          cy={CY}
          r={92}
          fill="none"
          stroke="var(--border)"
          strokeDasharray="3 5"
        />

        {placed.map((a) => (
          <path
            key={`e-${a.id}`}
            className="arch-edge"
            d={`M${CX},${CY} L${a.x},${a.y}`}
            stroke={colorOf(a.domain)}
            strokeOpacity={0.55}
            strokeWidth={1.4}
            strokeDasharray={a.auto ? undefined : "4 4"}
            fill="none"
          />
        ))}

        {placed
          .filter((a) => a.auto)
          .map((a) => (
            <circle key={`p-${a.id}`} className="arch-pulse" cx={a.x} cy={a.y} r={6} fill="none" stroke={colorOf(a.domain)} strokeWidth={1.5} opacity={0} />
          ))}

        <g className="arch-node">
          <circle cx={CX} cy={CY} r={52} fill="var(--bg-panel)" stroke="var(--secondary)" strokeWidth={2.2} />
          <text x={CX} y={CY - 8} textAnchor="middle" fontSize={11.5} fill="var(--text)" className="font-mono" fontWeight={600}>
            {m.orchestrator}
          </text>
          <text x={CX} y={CY + 7} textAnchor="middle" fontSize={8} fill="var(--text-dim)" className="font-mono">
            LangGraph + ReAct
          </text>
          <text x={CX} y={CY + 19} textAnchor="middle" fontSize={8} fill="var(--text-dim)" className="font-mono">
            outils via MCP
          </text>
        </g>

        <g>
          <rect x={CX - 78} y={CY + 84} width={156} height={16} rx={8} fill="var(--bg-panel)" stroke="var(--border)" />
          <text x={CX} y={CY + 95} textAnchor="middle" fontSize={8} fill="var(--text-dim)" className="font-mono">
            {m.memory}
          </text>
        </g>

        {placed.map((a) => (
          <g className="arch-node" key={a.id}>
            <circle cx={a.x} cy={a.y} r={41} fill="var(--bg-panel)" stroke={colorOf(a.domain)} strokeWidth={1.8} />
            <text x={a.x} y={a.y - 2} textAnchor="middle" fontSize={8.6} fill="var(--text)" className="font-mono" fontWeight={600}>
              {a.label}
            </text>
            <text x={a.x} y={a.y + 11} textAnchor="middle" fontSize={6.6} fill="var(--text-dim)" className="font-mono">
              {m.agents[a.id]}
            </text>
          </g>
        ))}
      </svg>
      <p className="mt-4 font-mono text-[11px] leading-relaxed text-dim">
        {locale === "fr"
          ? "Aucun agent n'en déclenche un autre sans la confirmation du développeur. Une sauvegarde précède chaque correction, et les verdicts s'affichent en direct dans VS Code."
          : "No agent triggers another without the developer's confirmation. A backup comes before every fix, and verdicts appear live in VS Code."}
      </p>
    </div>
  );
}
