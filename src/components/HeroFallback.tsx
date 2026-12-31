"use client";

// 2D version of the MOKAI constellation, shown when the browser has no WebGL
// (hardware acceleration off, blocked GPU). Same agents, same colours.
import { SCENE_AGENTS } from "./three/AgentScene";

const COLORS: Record<string, string> = {
  quality: "#5b8dff",
  architecture: "#a06bff",
  deps: "#f0a857",
  interaction: "#3fc7a0",
};

const C = 200;

export default function HeroFallback() {
  const nodes = SCENE_AGENTS.map((a, i) => {
    const ring = i % 3;
    const r = [112, 140, 168][ring];
    const angle = -Math.PI / 2 + (i / SCENE_AGENTS.length) * Math.PI * 2;
    return {
      ...a,
      x: Math.round(C + Math.cos(angle) * r),
      y: Math.round(C + Math.sin(angle) * r * 0.82),
      color: COLORS[a.domain],
    };
  });

  return (
    <svg viewBox="0 0 400 400" className="webgl-fallback absolute inset-0 h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="fb-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#a06bff" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#5b8dff" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#5b8dff" stopOpacity="0" />
        </radialGradient>
        <filter id="fb-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <g className="spin">
        {[112, 140, 168].map((r) => (
          <ellipse key={r} cx={C} cy={C} rx={r} ry={r * 0.82} fill="none" stroke="#7c8cff" strokeOpacity="0.14" />
        ))}
        {nodes.map((n) => (
          <line key={`l-${n.id}`} x1={C} y1={C} x2={n.x} y2={n.y} stroke={n.color} strokeOpacity="0.45" strokeDasharray={n.auto ? undefined : "3 4"} />
        ))}
        {nodes.map((n) => (
          <g key={n.id}>
            <circle cx={n.x} cy={n.y} r="9" fill={n.color} opacity="0.35" filter="url(#fb-glow)" className={n.auto ? "pulse" : undefined} />
            <circle cx={n.x} cy={n.y} r="5" fill={n.color} />
          </g>
        ))}
      </g>
      <circle cx={C} cy={C} r="62" fill="url(#fb-core)" className="pulse" />
      <circle cx={C} cy={C} r="34" fill="none" stroke="#7fa8ff" strokeOpacity="0.6" />
      <circle cx={C} cy={C} r="4" fill="#ffffff" />
    </svg>
  );
}
