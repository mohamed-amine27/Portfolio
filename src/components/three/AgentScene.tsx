"use client";

// "Le signal" — one fixed WebGL layer behind the whole page.
//
// The orchestrator core and its 11 agents travel between anchor elements
// placed in the layout (src/lib/sceneState.ts → STAGES) and change formation
// for each section:
//   orbit     hero + contact   MOKAI as a constellation
//   clusters  expertise        5 domain clusters, the active one lights up
//   story     MOKAI story      4-step review: parallel run, synthesis,
//                              human approval ring, fix
//   chain     claims agent     a linear LangGraph pipeline with a human gate
//
// Rendering: fresnel core, additive glows, depth fog of particles, and on
// desktop + dark theme a bloom / vignette / grain post-processing stack.
// The canvas never takes pointer events; hover is resolved on the window.
// Without WebGL the component renders nothing and the page shows its 2D
// fallbacks (html:not([data-webgl="on"])).

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLocale } from "@/lib/i18n";
import { sceneState, STAGES, type Formation } from "@/lib/sceneState";

gsap.registerPlugin(ScrollTrigger);

type Domain = "quality" | "architecture" | "deps" | "interaction";

export const DOMAIN_COLOR: Record<Domain, string> = {
  quality: "#5b8dff",
  architecture: "#a06bff",
  deps: "#f0a857",
  interaction: "#3fc7a0",
};

export const SCENE_AGENTS: { id: string; label: string; domain: Domain; auto?: boolean }[] = [
  { id: "sonar", label: "SonarQube", domain: "quality", auto: true },
  { id: "compliance", label: "Compliance", domain: "quality", auto: true },
  { id: "testgen", label: "Test Gen", domain: "quality" },
  { id: "doc", label: "Doc", domain: "quality" },
  { id: "gen", label: "Code Gen", domain: "quality" },
  { id: "fix", label: "Fix", domain: "quality" },
  { id: "arch", label: "Architecture", domain: "architecture", auto: true },
  { id: "diff", label: "Semantic Diff", domain: "architecture" },
  { id: "deps", label: "Dep Risk", domain: "deps", auto: true },
  { id: "watcher", label: "Watcher", domain: "interaction" },
  { id: "interviewer", label: "Interviewer", domain: "interaction" },
];

export const CLUSTER_COLORS = ["#3d7bff", "#8b5cff", "#4fd1ff", "#a78bfa", "#6d8bff"];

const BASE_RADIUS = 3.2;
// MOKAI story: the agents involved in each of the 8 steps.
//   0 watch · 1 parallel analysis · 2 synthesis (core) · 3 human approval (ring)
//   4 tests & docs · 5 generation & fix · 6 change impact · 7 review interview
export const STORY_AGENTS: string[][] = [
  ["watcher"],
  ["sonar", "compliance", "deps", "arch"],
  [],
  [],
  ["testgen", "doc"],
  ["gen", "fix"],
  ["diff"],
  ["interviewer"],
];
const SYNTHESIS_STEP = 2;
const APPROVAL_STEP = 3;

const FORMATIONS: Formation[] = ["orbit", "clusters", "story", "chain", "tetra", "trajectory"];

// Roles: one profile, four vertices of a tetrahedron.
export const ROLE_COLORS = ["#3d7bff", "#8b5cff", "#4fd1ff", "#a78bfa"];
const TETRA = [
  [1, 1, 1],
  [-1, -1, 1],
  [-1, 1, -1],
  [1, -1, -1],
].map(([x, y, z]) => new THREE.Vector3(x, y, z).normalize().multiplyScalar(2.6));
const TETRA_EDGES = [
  [0, 1],
  [0, 2],
  [0, 3],
  [1, 2],
  [1, 3],
  [2, 3],
];

// Experience: an ascending trajectory; agents 0-2 are the internships
// (0 = Tritux 2026, 1 = SaphirConsult 2025, 2 = SaphirConsult 2024).
export const TRAJ_COLORS = ["#9fe3ff", "#5b8dff", "#8b5cff"];
const MILESTONE_T = [0.9, 0.5, 0.12];
const MILESTONE_SIZE = [1.35, 1.12, 0.92];
const BEAD_T = [0.04, 0.24, 0.33, 0.41, 0.62, 0.71, 0.8, 0.97];
const trajT = (i: number) => (i < 3 ? MILESTONE_T[i] : BEAD_T[i - 3]);
const trajPoint = (t: number, out: THREE.Vector3) =>
  out.set(-3.4 + 6.8 * t, -2.3 + 4.6 * (0.35 * t + 0.65 * t * t), Math.sin(t * Math.PI) * 0.9);
// Agents sorted along the path, so each one links to its predecessor.
const TRAJ_ORDER = Array.from({ length: 11 }, (_, i) => i).sort((a, b) => trajT(a) - trajT(b));
const TRAJ_PREV = (() => {
  const prev: number[] = new Array(11).fill(-1);
  TRAJ_ORDER.forEach((agent, k) => (prev[agent] = k === 0 ? -1 : TRAJ_ORDER[k - 1]));
  return prev;
})();
// Chain centred on the origin: entry at -4.4, five nodes, gate above 4→5.
const CHAIN_X = [-2.6, -0.85, 0.9, 2.65, 4.4];
const CHAIN_EXTENT = 8.8;
const ION = new THREE.Color("#9fe3ff");
const CHAIN_DIM = new THREE.Color("#6a5bd6");

const VignetteGrainShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uVignette: { value: 0.45 },
    uGrain: { value: 0.012 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uVignette;
    uniform float uGrain;
    varying vec2 vUv;
    float rand(vec2 co) { return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453); }
    void main() {
      vec4 col = texture2D(tDiffuse, vUv);
      float d = distance(vUv, vec2(0.5));
      col.rgb *= mix(1.0, smoothstep(0.85, 0.25, d), uVignette);
      col.rgb += (rand(vUv * 1000.0 + uTime) - 0.5) * uGrain;
      gl_FragColor = col;
    }
  `,
};

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.25, "rgba(255,255,255,0.45)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const damp = (current: number, target: number, lambda: number, dt: number) =>
  THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));

type Hover = { label: string; role: string; x: number; y: number; color: string } | null;

export default function AgentScene() {
  const { t } = useLocale();
  const mountRef = useRef<HTMLDivElement>(null);
  const rolesRef = useRef(t.mokai.agents);
  const [hover, setHover] = useState<Hover>(null);

  useEffect(() => {
    rolesRef.current = t.mokai.agents;
  }, [t]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // --- capability checks ---------------------------------------------------
    const probe = document.createElement("canvas");
    if (!(probe.getContext("webgl2") || probe.getContext("webgl"))) {
      console.warn("[AgentScene] WebGL désactivé : activez l'accélération matérielle pour voir la 3D.");
      return;
    }
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isSmall = window.matchMedia("(max-width: 768px)").matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: !isSmall, alpha: true, powerPreference: "high-performance" });
    } catch (err) {
      console.warn("[AgentScene] WebGL indisponible, affichage de la version 2D.", err);
      return;
    }
    const DPR = Math.min(window.devicePixelRatio, isSmall ? 1.5 : 1.75);
    renderer.setPixelRatio(DPR);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.setAttribute("aria-hidden", "true");
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const FOV = 35;
    const CAM_Z = 16;
    const camera = new THREE.PerspectiveCamera(FOV, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.set(0, 0, CAM_Z);

    const glow = glowTexture();
    const disposables: { dispose: () => void }[] = [glow];
    const track = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x);

    // --- particle depth field -------------------------------------------------
    const fieldCount = isSmall ? 700 : 1600;
    const fieldGeo = track(new THREE.BufferGeometry());
    const fpos = new Float32Array(fieldCount * 3);
    const fseed = new Float32Array(fieldCount);
    const ftint = new Float32Array(fieldCount);
    for (let i = 0; i < fieldCount; i++) {
      fpos[i * 3] = (Math.random() - 0.5) * 46;
      fpos[i * 3 + 1] = (Math.random() - 0.5) * 30;
      fpos[i * 3 + 2] = -Math.random() * 60 + 8;
      fseed[i] = Math.random() * 100;
      ftint[i] = Math.random();
    }
    fieldGeo.setAttribute("position", new THREE.BufferAttribute(fpos, 3));
    fieldGeo.setAttribute("aSeed", new THREE.BufferAttribute(fseed, 1));
    fieldGeo.setAttribute("aTint", new THREE.BufferAttribute(ftint, 1));
    const fieldMat = track(
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uPixelRatio: { value: DPR },
          uOpacity: { value: 1 },
          uBlue: { value: new THREE.Color("#3d7bff") },
          uViolet: { value: new THREE.Color("#8b5cff") },
        },
        vertexShader: /* glsl */ `
          attribute float aSeed;
          attribute float aTint;
          uniform float uTime;
          uniform float uPixelRatio;
          varying float vTint;
          varying float vTwinkle;
          varying float vDepth;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = (1.6 + fract(aSeed) * 2.2) * uPixelRatio * (14.0 / -mv.z);
            vTint = aTint;
            vTwinkle = 0.55 + 0.45 * sin(uTime * 0.9 + aSeed);
            vDepth = clamp(1.0 - (-mv.z - 4.0) / 50.0, 0.0, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uBlue;
          uniform vec3 uViolet;
          uniform float uOpacity;
          varying float vTint;
          varying float vTwinkle;
          varying float vDepth;
          void main() {
            float a = smoothstep(0.5, 0.0, length(gl_PointCoord - 0.5));
            gl_FragColor = vec4(mix(uBlue, uViolet, vTint), a * vTwinkle * vDepth * 0.85 * uOpacity);
          }
        `,
      })
    );
    const field = new THREE.Points(fieldGeo, fieldMat);
    scene.add(field);

    // --- constellation ----------------------------------------------------------
    const constellation = new THREE.Group();
    const inner = new THREE.Group();
    constellation.add(inner);
    scene.add(constellation);

    const coreGroup = new THREE.Group();
    inner.add(coreGroup);
    // Shape-shifting core: every movement (pointer, touch, scroll) pushes the
    // orchestrator along sphere → cube → octahedron → sphere, and fast moves
    // make its surface ripple. uMorph in [0,3), uEnergy in [0,1].
    const morphUniforms = { uMorph: { value: 0 }, uEnergy: { value: 0 }, uMorphTime: { value: 0 } };
    const MORPH_GLSL = /* glsl */ `
      uniform float uMorph;
      uniform float uEnergy;
      uniform float uMorphTime;
      vec3 shapeAt(vec3 p, float i) {
        float r = length(p);
        vec3 d = p / max(r, 1e-5);
        vec3 a = abs(d);
        if (i < 0.5) return d * r;                                   // sphere
        if (i < 1.5) return d / max(a.x, max(a.y, a.z)) * r * 0.82;  // cube
        return d / (a.x + a.y + a.z) * r * 1.38;                     // octahedron
      }
      vec3 morphPos(vec3 p) {
        float base = floor(uMorph);
        float f = smoothstep(0.0, 1.0, fract(uMorph));
        vec3 q = mix(shapeAt(p, base), shapeAt(p, mod(base + 1.0, 3.0)), f);
        vec3 n = normalize(p);
        float t = uMorphTime;
        float w = sin(n.x * 5.0 + t * 3.1) * sin(n.y * 4.0 + t * 2.3) * sin(n.z * 4.5 + t * 2.7);
        return q + n * w * uEnergy * 0.3 * length(p);
      }
    `;
    const coreMat = track(
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uTime: { value: 0 },
          uA: { value: new THREE.Color("#3d7bff") },
          uB: { value: new THREE.Color("#8b5cff") },
          uIntensity: { value: 1 },
          ...morphUniforms,
        },
        vertexShader: /* glsl */ `
          ${MORPH_GLSL}
          varying vec3 vV;
          varying vec3 vMv;
          void main() {
            vec4 mv = modelViewMatrix * vec4(morphPos(position), 1.0);
            vMv = mv.xyz;
            vV = normalize(-mv.xyz);
            gl_Position = projectionMatrix * mv;
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uA;
          uniform vec3 uB;
          uniform float uTime;
          uniform float uIntensity;
          varying vec3 vV;
          varying vec3 vMv;
          void main() {
            // face normal from screen derivatives: crisp facets on cube/octahedron
            vec3 vN = normalize(cross(dFdx(vMv), dFdy(vMv)));
            if (dot(vN, vV) < 0.0) vN = -vN;
            float f = pow(1.0 - max(dot(vN, vV), 0.0), 2.2);
            float pulse = 0.85 + 0.15 * sin(uTime * 1.6);
            gl_FragColor = vec4(mix(uA, uB, f), (0.18 + f * 0.95) * pulse * uIntensity);
          }
        `,
      })
    );
    coreGroup.add(new THREE.Mesh(track(new THREE.SphereGeometry(0.85, 64, 64)), coreMat));
    const wireMat = track(new THREE.LineBasicMaterial({ color: "#7fa8ff", transparent: true, opacity: 0.45, blending: THREE.AdditiveBlending, depthWrite: false }));
    wireMat.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, morphUniforms);
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", `#include <common>\n${MORPH_GLSL}`)
        .replace("#include <begin_vertex>", "vec3 transformed = morphPos(position);");
    };
    const wire = new THREE.LineSegments(track(new THREE.EdgesGeometry(track(new THREE.IcosahedronGeometry(1.25, 1)))), wireMat);
    coreGroup.add(wire);
    const coreHaloMat = track(new THREE.SpriteMaterial({ map: glow, color: "#3d7bff", transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
    const coreHalo = new THREE.Sprite(coreHaloMat);
    coreHalo.scale.setScalar(5.2);
    coreGroup.add(coreHalo);

    // human-approval ring (MOKAI story step 3)
    const ringMat = track(new THREE.MeshBasicMaterial({ color: ION, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
    const ring = new THREE.Mesh(track(new THREE.TorusGeometry(1.75, 0.018, 8, 128)), ringMat);
    inner.add(ring);

    // orbit rings
    const orbitTilts = [new THREE.Euler(1.15, 0, 0.2), new THREE.Euler(1.45, 0.5, -0.35), new THREE.Euler(0.85, -0.6, 0.5)];
    const orbitMat = track(new THREE.LineBasicMaterial({ color: "#7c8cff", transparent: true, opacity: 0.12, depthWrite: false }));
    orbitTilts.forEach((tilt, r) => {
      const pts: THREE.Vector3[] = [];
      const rad = BASE_RADIUS * (0.62 + r * 0.19);
      for (let k = 0; k <= 128; k++) {
        const a = (k / 128) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * rad, 0, Math.sin(a) * rad).applyEuler(tilt));
      }
      inner.add(new THREE.Line(track(new THREE.BufferGeometry().setFromPoints(pts)), orbitMat));
    });

    type Agent = {
      id: string;
      label: string;
      auto: boolean;
      domainColor: THREE.Color;
      clusterColor: THREE.Color;
      chainColor: THREE.Color;
      roleColor: THREE.Color;
      trajColor: THREE.Color;
      colorHex: string;
      radius: number;
      speed: number;
      phase: number;
      tilt: THREE.Euler;
      cluster: number;
      member: number;
      mat: THREE.MeshBasicMaterial;
      haloMat: THREE.SpriteMaterial;
      node: THREE.Mesh;
      halo: THREE.Sprite;
      hit: THREE.Mesh;
      appear: { v: number };
      light: number; // damped highlight 0..1.6
      pos: THREE.Vector3;
    };

    const nodeGeo = track(new THREE.SphereGeometry(0.13, 20, 20));
    const hitGeo = track(new THREE.SphereGeometry(0.42, 8, 8));
    const hitMat = track(new THREE.MeshBasicMaterial({ visible: false }));
    const memberCount = [0, 0, 0, 0, 0];

    const agents: Agent[] = SCENE_AGENTS.map((a, i) => {
      const ringIdx = i % 3;
      const cluster = i % 5;
      const member = memberCount[cluster]++;
      const domainColor = new THREE.Color(DOMAIN_COLOR[a.domain]);
      const mat = track(new THREE.MeshBasicMaterial({ color: domainColor.clone(), transparent: true }));
      const haloMat = track(new THREE.SpriteMaterial({ map: glow, color: domainColor.clone(), transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false }));
      const node = new THREE.Mesh(nodeGeo, mat);
      const halo = new THREE.Sprite(haloMat);
      const hit = new THREE.Mesh(hitGeo, hitMat);
      hit.userData.index = i;
      inner.add(node, halo, hit);
      return {
        id: a.id,
        label: a.label,
        auto: Boolean(a.auto),
        domainColor,
        clusterColor: new THREE.Color(CLUSTER_COLORS[cluster]),
        chainColor: i === 0 ? ION.clone() : i === 5 ? new THREE.Color("#d6deff") : CHAIN_DIM.clone(),
        roleColor: new THREE.Color(i < 4 ? ROLE_COLORS[i] : "#6f6fb8"),
        trajColor: new THREE.Color(i < 3 ? TRAJ_COLORS[i] : "#4a4f8a"),
        colorHex: DOMAIN_COLOR[a.domain],
        radius: BASE_RADIUS * (0.62 + ringIdx * 0.19),
        speed: (0.08 + (i % 4) * 0.018) * (ringIdx === 1 ? -1 : 1),
        phase: (i / SCENE_AGENTS.length) * Math.PI * 2,
        tilt: orbitTilts[ringIdx],
        cluster,
        member,
        mat,
        haloMat,
        node,
        halo,
        hit,
        appear: { v: reduceMotion ? 1 : 0 },
        light: 1,
        pos: new THREE.Vector3(),
      };
    });

    // edges (one LineSegments, vertex colours updated per frame)
    const edgePos = new Float32Array(agents.length * 6);
    const edgeCol = new Float32Array(agents.length * 6);
    const edgeGeo = track(new THREE.BufferGeometry());
    edgeGeo.setAttribute("position", new THREE.BufferAttribute(edgePos, 3));
    edgeGeo.setAttribute("color", new THREE.BufferAttribute(edgeCol, 3));
    const edgeMat = track(new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
    inner.add(new THREE.LineSegments(edgeGeo, edgeMat));

    // pulses: one per agent + one "request" travelling along the claims chain
    const pulsePos = new Float32Array((agents.length + 1) * 3);
    const pulseGeo = track(new THREE.BufferGeometry());
    pulseGeo.setAttribute("position", new THREE.BufferAttribute(pulsePos, 3));
    const pulseMat = track(new THREE.PointsMaterial({ map: glow, size: 0.42, color: "#cfe0ff", transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
    inner.add(new THREE.Points(pulseGeo, pulseMat));

    // --- post-processing (desktop, dark theme) ---------------------------------
    let composer: EffectComposer | null = null;
    let bloom: UnrealBloomPass | null = null;
    let grainPass: ShaderPass | null = null;
    const buildComposer = () => {
      composer = new EffectComposer(renderer);
      composer.setPixelRatio(Math.min(DPR, 1.25));
      composer.setSize(window.innerWidth, window.innerHeight);
      composer.addPass(new RenderPass(scene, camera));
      bloom = new UnrealBloomPass(new THREE.Vector2(window.innerWidth / 2, window.innerHeight / 2), 0.55, 0.6, 0.22);
      composer.addPass(bloom);
      grainPass = new ShaderPass(VignetteGrainShader);
      composer.addPass(grainPass);
      composer.addPass(new OutputPass());
    };
    const disposeComposer = () => {
      composer?.dispose();
      bloom?.dispose();
      composer = null;
      bloom = null;
      grainPass = null;
    };

    // --- theme -----------------------------------------------------------------
    const VOID = new THREE.Color("#030308");
    const applyTheme = () => {
      const dark = document.documentElement.classList.contains("dark");
      const blend = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
      [fieldMat, coreMat, wireMat, edgeMat, pulseMat, coreHaloMat, ringMat, ...agents.map((a) => a.haloMat)].forEach((m) => {
        m.blending = blend;
        m.needsUpdate = true;
      });
      fieldMat.uniforms.uOpacity.value = dark ? 1 : 0.7;
      coreHaloMat.opacity = dark ? 0.55 : 0.25;
      wireMat.color.set(dark ? "#7fa8ff" : "#2f5fe0");
      orbitMat.opacity = dark ? 0.12 : 0.2;
      if (dark && isDesktop) {
        // Opaque canvas = the page background; bloom needs it.
        scene.background = VOID;
        renderer.setClearColor(VOID, 1);
        if (!composer) buildComposer();
      } else {
        scene.background = null;
        renderer.setClearColor(0x000000, 0);
        disposeComposer();
      }
    };
    applyTheme();
    const themeObserver = new MutationObserver(applyTheme);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    // --- anchoring: pick the stage nearest to the viewport centre ---------------
    const visibleHeight = 2 * CAM_Z * Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const anchorTarget = { x: 0, y: 0, s: 1, presence: 1 };
    const weights: Record<Formation, number> = { orbit: 1, clusters: 0, story: 0, chain: 0, tetra: 0, trajectory: 0 };
    let activeStage = "hero-stage";
    let activeFormation: Formation = "orbit";
    let firstAnchor = true;
    let baseScale = 1;

    const pickStage = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      let best: { id: string; formation: Formation; r: DOMRect; d: number } | null = null;
      for (const st of STAGES) {
        const el = document.getElementById(st.id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue; // hidden (e.g. mobile)
        if (r.bottom < -h * 0.15 || r.top > h * 1.15) continue;
        const d = Math.abs(r.top + r.height / 2 - h / 2);
        if (!best || d < best.d) best = { ...st, r, d };
      }
      if (!best) {
        anchorTarget.presence = 0;
        return;
      }
      anchorTarget.presence = 1;
      activeStage = best.id;
      activeFormation = best.formation;
      const r = best.r;
      const ndcX = ((r.left + r.width / 2) / w) * 2 - 1;
      const ndcY = -(((r.top + r.height / 2) / h) * 2 - 1);
      const visibleWidth = visibleHeight * (w / h);
      anchorTarget.x = (ndcX * visibleWidth) / 2;
      anchorTarget.y = (ndcY * visibleHeight) / 2;
      if (best.formation === "trajectory") {
        anchorTarget.s = ((Math.min(r.width, r.height * 1.3) / h) * visibleHeight * 0.85) / 7.2;
      } else if (best.formation === "chain") {
        // The chain is horizontal: fit it to the stage width.
        anchorTarget.s = ((r.width / h) * visibleHeight * 0.9) / CHAIN_EXTENT;
      } else {
        const stageWorld = (Math.min(r.width, r.height) / h) * visibleHeight;
        anchorTarget.s = (stageWorld * 0.46) / BASE_RADIUS;
      }
    };

    // --- pointer ----------------------------------------------------------------
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const ndc = new THREE.Vector2(-10, -10);
    const raycaster = new THREE.Raycaster();
    let hovered = -1;
    const motion = { energy: 0, morph: 0, lastX: -1, lastY: -1, lastScroll: window.scrollY, spin: 0 };
    const pushEnergy = (px: number) => {
      if (reduceMotion) return;
      motion.energy = Math.min(motion.energy + px / 900, 1.6);
    };
    const onMovePush = (e: PointerEvent) => {
      if (motion.lastX >= 0) pushEnergy(Math.hypot(e.clientX - motion.lastX, e.clientY - motion.lastY));
      motion.lastX = e.clientX;
      motion.lastY = e.clientY;
    };
    const onScrollPush = () => {
      pushEnergy(Math.abs(window.scrollY - motion.lastScroll) * 0.6);
      motion.lastScroll = window.scrollY;
    };
    window.addEventListener("pointermove", onMovePush, { passive: true });
    window.addEventListener("scroll", onScrollPush, { passive: true });
    const onPointerMove = (e: PointerEvent) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
      ndc.set(pointer.tx, -pointer.ty);
    };
    const onClick = (e: MouseEvent) => {
      if (hovered < 0 || activeStage !== "hero-stage") return;
      if ((e.target as HTMLElement).closest("a,button,input,textarea,select,label")) return;
      document.getElementById("mokai")?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    };
    const canHover = window.matchMedia("(hover: hover)").matches;
    if (canHover) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("click", onClick);
    }

    // --- GSAP: intro + global scroll depth ----------------------------------------
    const intro = { v: reduceMotion ? 1 : 0 };
    const scroll = { depth: 0 };
    const ctx = gsap.context(() => {
      if (!reduceMotion) {
        const tl = gsap.timeline({ delay: 0.25 });
        tl.to(intro, { v: 1, duration: 1.4, ease: "expo.out" });
        tl.to(agents.map((a) => a.appear), { v: 1, duration: 0.9, stagger: 0.07, ease: "back.out(1.6)" }, 0.35);
      }
      gsap.to(scroll, {
        depth: 34,
        ease: "none",
        scrollTrigger: { trigger: document.documentElement, start: "top top", end: "bottom bottom", scrub: 1.2 },
      });
    });

    // --- per-formation target positions -------------------------------------------
    const tmp = new THREE.Vector3();
    const tmp2 = new THREE.Vector3();
    const acc = new THREE.Vector3();
    const edgeS = new THREE.Vector3();
    const edgeE = new THREE.Vector3();
    const colorAcc = new THREE.Color();
    const tmpColor = new THREE.Color();
    const chainPoint = (j: number, out: THREE.Vector3) => out.set(CHAIN_X[j], 0, 0);
    const gatePoint = (out: THREE.Vector3) => out.set((CHAIN_X[3] + CHAIN_X[4]) / 2, 1.3, 0);
    const entryPoint = new THREE.Vector3(-4.4, 0, 0);

    const orbitPos = (a: Agent, time: number, out: THREE.Vector3) => {
      const ang = a.phase + (reduceMotion ? 0 : time * a.speed);
      return out.set(Math.cos(ang) * a.radius, 0, Math.sin(ang) * a.radius).applyEuler(a.tilt);
    };
    const clusterPos = (a: Agent, time: number, out: THREE.Vector3) => {
      const ca = -Math.PI / 2 + (a.cluster / 5) * Math.PI * 2;
      const cx = Math.cos(ca) * 2.5;
      const cy = -Math.sin(ca) * 2.5; // cluster 0 at the top, then clockwise
      const la = a.member * 2.1 + (reduceMotion ? 0 : time * 0.5);
      return out.set(cx + Math.cos(la) * 0.48, cy + Math.sin(la) * 0.48, Math.sin(la) * 0.3);
    };
    const chainPos = (i: number, out: THREE.Vector3) => {
      if (i < 5) return chainPoint(i, out);
      if (i === 5) return gatePoint(out);
      return out.set(0, 0, -2); // unused agents fold away behind
    };

    const storyHighlight = (a: Agent, _i: number, step: number) => {
      const idx = Math.min(STORY_AGENTS.length - 1, Math.floor(step));
      if (idx === SYNTHESIS_STEP) return a.auto ? 0.9 : 0.35; // reports flow back
      if (idx === APPROVAL_STEP) return 0.4;
      return STORY_AGENTS[idx].includes(a.id) ? 1.65 : 0.35;
    };

    // --- loop ---------------------------------------------------------------------
    const timer = new THREE.Timer();
    const nodeWorld = new THREE.Vector3();
    let raf = 0;
    let lastHoverKey = "";

    const updateHover = () => {
      const allowed = canHover && (activeStage === "hero-stage" || activeStage === "mokai-stage") && weights.orbit + weights.story > 0.8;
      if (!allowed || ndc.x < -1.5) {
        if (hovered !== -1 || lastHoverKey) {
          hovered = -1;
          lastHoverKey = "";
          document.body.style.cursor = "";
          setHover(null);
        }
        return;
      }
      raycaster.setFromCamera(ndc, camera);
      const hit = raycaster.intersectObjects(agents.map((a) => a.hit), false)[0];
      const idx = hit ? (hit.object.userData.index as number) : -1;
      if (idx !== hovered) {
        hovered = idx;
        document.body.style.cursor = idx >= 0 && activeStage === "hero-stage" ? "pointer" : "";
      }
      if (idx >= 0) {
        const a = agents[idx];
        a.node.getWorldPosition(nodeWorld).project(camera);
        const x = Math.round((nodeWorld.x * 0.5 + 0.5) * window.innerWidth);
        const y = Math.round((-nodeWorld.y * 0.5 + 0.5) * window.innerHeight);
        const key = `${idx}:${x >> 2}:${y >> 2}`;
        if (key !== lastHoverKey) {
          lastHoverKey = key;
          setHover({ label: a.label, role: rolesRef.current[a.id] ?? "", x, y, color: a.colorHex });
        }
      } else if (lastHoverKey) {
        lastHoverKey = "";
        setHover(null);
      }
    };

    const render = () => {
      timer.update();
      const time = timer.getElapsed();
      const dt = Math.min(timer.getDelta(), 0.05) || 0.016;

      pickStage();
      const k = reduceMotion ? 1 : dt;
      const lam = reduceMotion ? 1e3 : 3.2;
      if (firstAnchor) {
        constellation.position.set(anchorTarget.x, anchorTarget.y, 0);
        baseScale = anchorTarget.s;
        // Start at the right visibility: no fade-out from the centre when
        // no stage is on screen yet (e.g. mobile, stage below the text).
        constellation.userData.presence = anchorTarget.presence;
        firstAnchor = false;
      }
      constellation.position.x = damp(constellation.position.x, anchorTarget.x, lam, k);
      constellation.position.y = damp(constellation.position.y, anchorTarget.y, lam, k);
      baseScale = damp(baseScale, anchorTarget.s, lam, k);
      constellation.scale.setScalar(Math.max(baseScale * intro.v, 0.0001));
      for (const f of FORMATIONS) weights[f] = damp(weights[f], f === activeFormation ? 1 : 0, reduceMotion ? 1e3 : 3, k);

      const presence = damp((constellation.userData.presence as number) ?? 1, anchorTarget.presence, 2.5, k);
      constellation.userData.presence = presence;
      constellation.visible = presence > 0.02;

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      // Rotation: free in orbit/story, held flat for clusters and the chain so
      // they read as diagrams.
      const flat = weights.clusters + weights.chain + weights.trajectory;
      inner.rotation.y = (1 - flat) * ((reduceMotion ? 0 : time * 0.06) + pointer.x * 0.35) + flat * pointer.x * 0.12;
      inner.rotation.x = (1 - flat) * (0.18 + pointer.y * 0.22) + flat * pointer.y * 0.08;
      motion.spin += Math.min(motion.energy, 1) * dt * 2.4;
      wire.rotation.y = reduceMotion ? 0 : -time * 0.12 - motion.spin;
      wire.rotation.z = reduceMotion ? 0 : time * 0.05;

      const step = sceneState.storyStep;
      const coreScale =
        weights.orbit + weights.story * (Math.floor(step) === SYNTHESIS_STEP ? 1.2 : 1) + weights.clusters * 0.55 + weights.tetra * 0.5;
      coreGroup.scale.setScalar(Math.max(coreScale, 0.0001));
      // movement drives the shape; energy decays so it settles when you stop
      motion.morph = (motion.morph + Math.min(motion.energy, 1) * dt * 1.9) % 3;
      motion.energy = damp(motion.energy, 0, 1.8, dt);
      morphUniforms.uMorph.value = motion.morph;
      morphUniforms.uEnergy.value = Math.min(motion.energy, 1);
      morphUniforms.uMorphTime.value = time;
      coreMat.uniforms.uTime.value = time;
      coreMat.uniforms.uIntensity.value = presence;
      wireMat.opacity = 0.45 * presence * (1 - weights.chain - weights.trajectory);
      orbitMat.opacity = (document.documentElement.classList.contains("dark") ? 0.12 : 0.2) * presence * (weights.orbit + weights.story);
      ringMat.opacity = weights.story * (Math.floor(step) === APPROVAL_STEP ? 0.9 : 0) * presence;
      ring.rotation.x = Math.PI / 2 + 0.2;
      ring.rotation.z = time * 0.3;

      // agents: every formation gives a position, an edge (start → end),
      // a colour and a highlight; the damped weights blend them.
      const role = sceneState.activeRole;
      const exp = sceneState.activeExperience;
      agents.forEach((a, i) => {
        const wOrbit = weights.orbit + weights.story;
        acc.set(0, 0, 0);
        edgeS.set(0, 0, 0);
        edgeE.set(0, 0, 0);

        // orbit / story: radial edge from the core
        orbitPos(a, time, tmp);
        acc.addScaledVector(tmp, wOrbit);
        edgeE.addScaledVector(tmp, wOrbit);
        // clusters: radial edge from the (smaller) core
        clusterPos(a, time, tmp);
        acc.addScaledVector(tmp, weights.clusters);
        edgeE.addScaledVector(tmp, weights.clusters);
        // chain: edge from the previous node
        chainPos(i, tmp);
        acc.addScaledVector(tmp, weights.chain);
        edgeE.addScaledVector(tmp, weights.chain);
        if (i === 0) tmp2.copy(entryPoint);
        else if (i === 5) chainPoint(3, tmp2);
        else if (i < 5) chainPoint(i - 1, tmp2);
        else tmp2.set(0, 0, -2);
        edgeS.addScaledVector(tmp2, weights.chain);
        // tetra: vertices for the 4 roles, edge midpoints for the others
        if (i < 4) {
          tmp.copy(TETRA[i]);
          acc.addScaledVector(tmp, weights.tetra);
          edgeE.addScaledVector(tmp, weights.tetra);
        } else if (i < 10) {
          const [va, vb] = TETRA_EDGES[i - 4];
          tmp.copy(TETRA[va]).add(TETRA[vb]).multiplyScalar(0.5);
          acc.addScaledVector(tmp, weights.tetra);
          edgeS.addScaledVector(TETRA[va], weights.tetra);
          edgeE.addScaledVector(TETRA[vb], weights.tetra);
        }
        // trajectory: points on the ascending path, linked in order
        trajPoint(trajT(i), tmp);
        acc.addScaledVector(tmp, weights.trajectory);
        edgeE.addScaledVector(tmp, weights.trajectory);
        const prev = TRAJ_PREV[i];
        trajPoint(prev < 0 ? 0 : trajT(prev), tmp2);
        edgeS.addScaledVector(tmp2, weights.trajectory);

        acc.multiplyScalar(a.appear.v);
        edgeS.multiplyScalar(a.appear.v);
        edgeE.multiplyScalar(a.appear.v);
        a.pos.copy(acc);

        // highlight for the dominant formation
        let target = 1;
        if (weights.clusters > 0.5) target = sceneState.activeCluster < 0 ? 1 : a.cluster === sceneState.activeCluster ? 1.6 : 0.45;
        else if (weights.story > 0.5) target = storyHighlight(a, i, step);
        else if (weights.chain > 0.5) target = i > 5 ? 0 : i === 0 ? 1.4 : i === 5 ? 1.05 : 0.8;
        else if (weights.tetra > 0.5) {
          if (i === 10) target = 0;
          else if (i < 4) target = role < 0 ? 1.4 : i === role ? 1.9 : 0.8;
          else {
            const [va, vb] = TETRA_EDGES[i - 4];
            target = role < 0 ? 0.6 : va === role || vb === role ? 0.85 : 0.35;
          }
        } else if (weights.trajectory > 0.5) {
          const activeT = MILESTONE_T[exp] ?? 0.9;
          if (i < 3) target = (i === exp ? 1.5 : 0.85) * MILESTONE_SIZE[i];
          else target = trajT(i) <= activeT ? 0.6 : 0.28;
        }
        if (hovered === i) target = Math.max(target, 1.6);
        a.light = damp(a.light, target, 6, k);

        const sc = Math.max(a.appear.v * a.light, 0.0001);
        a.node.position.copy(acc);
        a.node.scale.setScalar(sc);
        a.halo.position.copy(acc);
        a.halo.scale.setScalar(0.95 * sc);
        a.hit.position.copy(acc);

        colorAcc.setRGB(0, 0, 0);
        colorAcc.add(tmpColor.copy(a.domainColor).multiplyScalar(wOrbit));
        colorAcc.add(tmpColor.copy(a.clusterColor).multiplyScalar(weights.clusters));
        colorAcc.add(tmpColor.copy(a.chainColor).multiplyScalar(weights.chain));
        colorAcc.add(tmpColor.copy(a.roleColor).multiplyScalar(weights.tetra));
        colorAcc.add(tmpColor.copy(a.trajColor).multiplyScalar(weights.trajectory));
        a.mat.color.copy(colorAcc);
        a.mat.opacity = presence * (a.light < 0.08 ? a.light : Math.min(1, a.light + 0.2));
        a.haloMat.color.copy(colorAcc);
        a.haloMat.opacity = 0.85 * presence * Math.min(1, a.light);

        edgePos.set([edgeS.x, edgeS.y, edgeS.z, edgeE.x, edgeE.y, edgeE.z], i * 6);
        const hiddenInChain = i > 5 ? weights.chain : 0;
        const hiddenInTetra = i === 10 ? weights.tetra : 0;
        const e = presence * Math.min(1, Math.max(a.light, 0.35)) * (1 - hiddenInChain - hiddenInTetra);
        edgeCol.set([colorAcc.r * 0.25 * e, colorAcc.g * 0.25 * e, colorAcc.b * 0.25 * e, colorAcc.r * e, colorAcc.g * e, colorAcc.b * e], i * 6);

        // pulses travel from the core in orbit / story only
        let kk = 0;
        if (!reduceMotion && wOrbit > 0.5) {
          if (weights.story > 0.5) {
            const idx = Math.min(STORY_AGENTS.length - 1, Math.floor(step));
            const inward = idx === SYNTHESIS_STEP;
            const active = inward ? a.auto : STORY_AGENTS[idx].includes(a.id);
            const c = (time * 0.7 + i * 0.37) % 1;
            kk = active ? (inward ? 1 - c : c) : 0;
          } else {
            kk = a.auto ? (time * 0.55 + i * 0.37) % 1 : Math.min(1, Math.max(0, ((time * 0.18 + i * 0.29) % 1.6) - 0.6));
          }
        } else if (!reduceMotion && weights.tetra > 0.5 && i < 4 && (role < 0 || i === role)) {
          kk = (time * 0.5 + i * 0.25) % 1;
        }
        pulsePos.set([acc.x * kk, acc.y * kk, acc.z * kk], i * 3);
      });

      // the claim travelling along the chain
      const req = agents.length * 3;
      if (weights.chain > 0.5) {
        const p = Math.min(Math.max(sceneState.chainProgress, 0), 1) * 5; // entry→n0→…→n4
        const seg = Math.min(Math.floor(p), 4);
        const f = p - seg;
        const from = seg === 0 ? entryPoint : agents[seg - 1].pos;
        const to = agents[seg].pos;
        tmp.copy(from).lerp(to, f);
        pulsePos.set([tmp.x, tmp.y, tmp.z], req);
      } else if (weights.trajectory > 0.5 && !reduceMotion) {
        // a spark climbs the path up to the internship in view
        const activeT = MILESTONE_T[sceneState.activeExperience] ?? 0.9;
        trajPoint(((time * 0.22) % 1) * activeT, tmp);
        pulsePos.set([tmp.x, tmp.y, tmp.z], req);
      } else {
        pulsePos.set([0, 0, 0], req);
      }

      edgeGeo.attributes.position.needsUpdate = true;
      edgeGeo.attributes.color.needsUpdate = true;
      pulseGeo.attributes.position.needsUpdate = true;
      pulseMat.opacity = 0.95 * presence;

      field.position.z = scroll.depth;
      field.rotation.z = scroll.depth * 0.004;
      field.position.x = -pointer.x * 0.6;
      field.position.y = pointer.y * 0.4;
      fieldMat.uniforms.uTime.value = time;

      updateHover();
      if (composer) {
        if (grainPass) grainPass.uniforms.uTime.value = time;
        composer.render();
      } else {
        renderer.render(scene, camera);
      }
    };

    const loop = () => {
      render();
      raf = requestAnimationFrame(loop);
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      composer?.setSize(window.innerWidth, window.innerHeight);
      if (reduceMotion) render();
    };
    window.addEventListener("resize", onResize);

    document.documentElement.dataset.webgl = "on";

    let onScrollStatic: (() => void) | null = null;
    if (reduceMotion) {
      render();
      onScrollStatic = () => render();
      window.addEventListener("scroll", onScrollStatic, { passive: true });
    } else {
      loop();
    }

    const onVisibility = () => {
      if (reduceMotion) return;
      cancelAnimationFrame(raf);
      if (!document.hidden) loop();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(raf);
      delete document.documentElement.dataset.webgl;
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointermove", onMovePush);
      window.removeEventListener("scroll", onScrollPush);
      window.removeEventListener("click", onClick);
      window.removeEventListener("resize", onResize);
      if (onScrollStatic) window.removeEventListener("scroll", onScrollStatic);
      document.removeEventListener("visibilitychange", onVisibility);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      document.body.style.cursor = "";
      delete document.documentElement.dataset.webgl;
      timer.dispose();
      disposeComposer();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <>
      <div ref={mountRef} className="pointer-events-none fixed inset-0 -z-10" />
      {hover && (
        <div
          role="status"
          className="pointer-events-none fixed z-40 -translate-x-1/2 -translate-y-[calc(100%+14px)] rounded-lg border border-white/10 bg-black/75 px-3 py-2 backdrop-blur-md"
          style={{ left: hover.x, top: hover.y }}
        >
          <div className="flex items-center gap-2 font-mono text-[11px] text-white">
            <span className="h-2 w-2 rounded-full" style={{ background: hover.color, boxShadow: `0 0 8px ${hover.color}` }} />
            {hover.label}
          </div>
          <div className="mt-0.5 font-mono text-[10px] text-white/60">{hover.role}</div>
        </div>
      )}
    </>
  );
}
