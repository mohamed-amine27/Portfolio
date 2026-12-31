"use client";

// Shows the original 2D neural background only when the browser cannot run
// WebGL, so the page keeps its depth on machines without GPU acceleration.
import { useEffect, useState } from "react";
import NeuralBackground from "./NeuralBackground";

export default function BackgroundFallback() {
  const [needed, setNeeded] = useState(false);
  useEffect(() => {
    const c = document.createElement("canvas");
    const ok = Boolean(c.getContext("webgl2") || c.getContext("webgl"));
    // Client-only capability check.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNeeded(!ok);
  }, []);
  return needed ? <NeuralBackground /> : null;
}
