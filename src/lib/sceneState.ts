// Shared, mutable state between the HTML sections (driven by GSAP
// ScrollTrigger) and the WebGL scene (read every frame). Plain object on
// purpose: no React re-render is needed for 60 fps updates.

export type Formation = "orbit" | "clusters" | "story" | "chain" | "tetra" | "trajectory";

export const sceneState = {
  /** Expertise: index of the highlighted domain (0-4), -1 when none. */
  activeCluster: -1,
  /** MOKAI story: continuous progress through the 4 steps (0..4). */
  storyStep: 0,
  /** Claims: continuous progress of the request along the chain (0..1). */
  chainProgress: 0,
  /** Roles: index of the highlighted role (0-3), -1 when none. */
  activeRole: -1,
  /** Experience: index of the internship in view (0 = most recent). */
  activeExperience: 0,
};

/** Each anchor element in the page and the formation it asks for. */
export const STAGES: { id: string; formation: Formation }[] = [
  { id: "hero-stage", formation: "orbit" },
  { id: "roles-stage", formation: "tetra" },
  { id: "expertise-stage", formation: "clusters" },
  { id: "mokai-stage", formation: "story" },
  { id: "claims-stage", formation: "chain" },
  { id: "experience-stage", formation: "trajectory" },
  { id: "contact-stage", formation: "orbit" },
];
