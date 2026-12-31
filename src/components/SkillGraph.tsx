"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "@/lib/i18n";
import { skillNodes, skillEdges, type SkillNode } from "@/lib/data";

type Positioned = SkillNode & { x: number; y: number; vx: number; vy: number };

const groupColor: Record<SkillNode["group"], string> = {
  core: "var(--primary-2)",
  orchestration: "var(--secondary-2)",
  llm: "var(--amber)",
  ml: "#ec6fa6",
  infra: "#4fd1c5",
  web: "#8fe08a",
};



const GROUP_ORDER: SkillNode["group"][] = [
  "core",
  "orchestration",
  "llm",
  "ml",
  "infra",
  "web",
];

const WIDTH = 680;
const HEIGHT = 460;

export default function SkillGraph() {
  const { t } = useLocale();
  const groupLabel = t.graph.groups;
  const [nodes, setNodes] = useState<Positioned[]>(() =>
    skillNodes.map((n, i) => {
      const angle = (i / skillNodes.length) * Math.PI * 2;
      return {
        ...n,
        // Rounded so the server-rendered HTML matches the browser exactly.
        x: Math.round(WIDTH / 2 + Math.cos(angle) * 190),
        y: Math.round(HEIGHT / 2 + Math.sin(angle) * 160),
        vx: 0,
        vy: 0,
      };
    })
  );
  const dragRef = useRef<{ id: string | null }>({ id: null });
  const [hovered, setHovered] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const frame = useRef<number>(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const tick = () => {
      setNodes((prev) => {
        const next = prev.map((n) => ({ ...n }));
        // repulsion
        for (let i = 0; i < next.length; i++) {
          for (let j = i + 1; j < next.length; j++) {
            const a = next[i];
            const b = next[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist = Math.sqrt(dx * dx + dy * dy) || 1;
            const min = 78;
            if (dist < min) {
              const force = ((min - dist) / dist) * 0.6;
              a.vx += dx * force * 0.02;
              a.vy += dy * force * 0.02;
              b.vx -= dx * force * 0.02;
              b.vy -= dy * force * 0.02;
            }
          }
        }
        // edges attraction
        for (const e of skillEdges) {
          const a = next.find((n) => n.id === e.source);
          const b = next.find((n) => n.id === e.target);
          if (!a || !b) continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 1;
          const target = 150;
          const force = (dist - target) * 0.0009;
          a.vx += dx * force;
          a.vy += dy * force;
          b.vx -= dx * force;
          b.vy -= dy * force;
        }
        // center pull + integrate + damping
        for (const n of next) {
          if (dragRef.current.id === n.id) continue;
          n.vx += (WIDTH / 2 - n.x) * 0.0006;
          n.vy += (HEIGHT / 2 - n.y) * 0.0006;
          n.vx *= 0.9;
          n.vy *= 0.9;
          n.x += n.vx;
          n.y += n.vy;
          n.x = Math.max(30, Math.min(WIDTH - 30, n.x));
          n.y = Math.max(30, Math.min(HEIGHT - 30, n.y));
        }
        return next;
      });
      if (!reduceMotion) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, []);

  const toSvgPoint = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * WIDTH,
      y: ((clientY - rect.top) / rect.height) * HEIGHT,
    };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current.id) return;
    const { x, y } = toSvgPoint(e.clientX, e.clientY);
    setNodes((prev) =>
      prev.map((n) =>
        n.id === dragRef.current.id ? { ...n, x, y, vx: 0, vy: 0 } : n
      )
    );
  };

  return (
    <div className="card w-full overflow-hidden">
      <div className="flex flex-wrap gap-x-5 gap-y-2 border-b border-border px-5 py-3.5">
        {GROUP_ORDER.map((g) => {
          const count = skillNodes.filter((n) => n.group === g).length;
          if (count === 0) return null;
          return (
            <div
              key={g}
              className="flex items-center gap-1.5 font-mono text-[10.5px] text-muted"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  background: groupColor[g],
                  boxShadow: `0 0 6px ${groupColor[g]}`,
                }}
              />
              {groupLabel[g]}
              <span className="text-dim">· {count}</span>
            </div>
          );
        })}
      </div>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="w-full touch-none"
        onPointerMove={onPointerMove}
        onPointerUp={() => (dragRef.current.id = null)}
        onPointerLeave={() => (dragRef.current.id = null)}
      >
        {skillEdges.map((e, i) => {
          const a = nodes.find((n) => n.id === e.source);
          const b = nodes.find((n) => n.id === e.target);
          if (!a || !b) return null;
          const active = hovered === a.id || hovered === b.id;
          return (
            <line
              key={i}
              x1={a.x}
              y1={a.y}
              x2={b.x}
              y2={b.y}
              stroke={active ? "var(--primary)" : "var(--border)"}
              strokeWidth={active ? 1.6 : 1}
              opacity={active ? 0.9 : 0.5}
            />
          );
        })}
        {nodes.map((n) => (
          <g
            key={n.id}
            transform={`translate(${n.x},${n.y})`}
            onPointerDown={() => (dragRef.current.id = n.id)}
            onPointerEnter={() => setHovered(n.id)}
            onPointerLeave={() => setHovered(null)}
            className="cursor-grab active:cursor-grabbing"
          >
            <circle
              r={hovered === n.id ? 8 : 6}
              fill="var(--bg-panel)"
              stroke={groupColor[n.group]}
              strokeWidth={2}
              style={{
                transition: "r 0.15s ease, filter 0.15s ease",
                filter:
                  hovered === n.id
                    ? `drop-shadow(0 0 6px ${groupColor[n.group]})`
                    : "none",
              }}
            />
            <text
              y={-14}
              textAnchor="middle"
              className="font-mono select-none"
              fontSize={10}
              fill="var(--text-muted)"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
