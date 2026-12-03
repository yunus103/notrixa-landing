"use client";

import { useEffect, useState } from "react";
import { flowDurations, type FlowPhase } from "@/content/hero";

const LAST: FlowPhase = 4;
// The finished frame shows briefly on first run, while the window rises in.
const FIRST_HOLD_MS = 1300;

/**
 * Loops the focal order through its phases while `running`. Starts on the finished
 * frame so server markup, no-JS and reduced motion all show the complete story;
 * pausing keeps the current phase and resumes from it.
 */
export function useOrderFlow(running: boolean) {
  const [flow, setFlow] = useState({ phase: LAST as FlowPhase, cycle: 0 });

  useEffect(() => {
    if (!running) return;
    const delay = flow.cycle === 0 && flow.phase === LAST ? FIRST_HOLD_MS : flowDurations[flow.phase];
    const timer = window.setTimeout(() => {
      setFlow((prev) =>
        prev.phase === LAST ? { phase: 0, cycle: prev.cycle + 1 } : { phase: (prev.phase + 1) as FlowPhase, cycle: prev.cycle }
      );
    }, delay);
    return () => window.clearTimeout(timer);
  }, [running, flow.phase, flow.cycle]);

  return flow;
}
