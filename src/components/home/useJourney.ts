"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

interface JourneyOptions {
  playing: boolean;
  loop?: boolean;
  stepMs?: number;
  holdMs?: number;
}

// Advances through a scenario's events one at a time. With reduced motion the
// whole journey is shown at once and nothing animates.
export function useJourney(length: number, { playing, loop = false, stepMs = 900, holdMs = 3200 }: JourneyOptions) {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(1);

  useEffect(() => {
    if (!playing || reduceMotion) return;
    const finished = step >= length;
    if (finished && !loop) return;
    const timer = setTimeout(() => setStep(finished ? 1 : step + 1), finished ? holdMs : stepMs);
    return () => clearTimeout(timer);
  }, [step, playing, reduceMotion, length, loop, stepMs, holdMs]);

  return { step: reduceMotion ? length : Math.min(step, length), setStep, reduceMotion };
}
