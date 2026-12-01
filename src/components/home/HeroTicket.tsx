"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import { OrderTicket } from "./OrderTicket";
import { useJourney } from "./useJourney";
import type { Scenario } from "@/types";

// Loops one scenario in the hero; pauses while off screen.
export function HeroTicket({ scenario, stageNames }: { scenario: Scenario; stageNames: string[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const { step } = useJourney(scenario.events?.length ?? 0, { playing: inView, loop: true, stepMs: 1100, holdMs: 3600 });

  return (
    <div ref={ref} className="w-full max-w-[560px]">
      <OrderTicket scenario={scenario} stageNames={stageNames} visible={step} />
    </div>
  );
}
