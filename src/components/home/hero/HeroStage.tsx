"use client";

import { useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";
import { cn } from "@/lib/utils";
import { RubberStamp } from "@/components/site/RubberStamp";
import { backLabels, heroLabel, heroWhatsapp, type BackLabel } from "@/content/hero";
import { ShippingLabel } from "./ShippingLabel";
import { StoreBar } from "./StoreBar";
import { useOrderFlow } from "./useOrderFlow";
import { usePageVisible } from "./usePageVisible";

/** An already processed label lying under the focal one; only its header and stamp show. */
function StackLabel({ label, className }: { label: BackLabel; className?: string }) {
  return (
    <div className={cn("absolute flex flex-col overflow-hidden rounded-[4px] border-[1.5px] border-ink bg-surface-3", className)}>
      <div className="flex h-10 flex-none items-center bg-ink px-4 sm:h-11">
        <span className="type-stamp text-[12.5px] text-signal">{heroLabel.kind}</span>
      </div>
      <p className="px-4 pt-3 text-[15px] font-bold text-fg-muted">
        {label.customer} <span className="font-normal">{label.city}</span>
      </p>
    </div>
  );
}

/**
 * Hero visual: a stack of cash-on-delivery labels on the yellow band. The top one is called, stamped
 * "Onaylandı", messaged on WhatsApp and written back to the store bar, then the next label drops on.
 * Decorative (aria-hidden): the headline beside it carries the message.
 */
export function HeroStage({ sampleNote, className }: { sampleNote?: string; className?: string }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { amount: 0.2 });
  const pageVisible = usePageVisible();
  const reduceMotion = useReducedMotion() ?? false;
  const running = inView && pageVisible && !reduceMotion;
  const { phase, cycle } = useOrderFlow(running);

  return (
    <div ref={stageRef} className={cn("relative", className)}>
      <div aria-hidden className="absolute inset-0">
        {/* Back of the stack: fanned out to the right so both outcomes stay readable. */}
        <StackLabel label={backLabels[0]} className="top-0 right-[-1%] left-[22%] h-[58%] rotate-[5deg]" />
        <RubberStamp tone="bad" size="sm" rotate={8} className="absolute top-[12%] right-[2%] z-[1] bg-surface-3">
          {backLabels[0].stamp}
        </RubberStamp>
        <StackLabel label={backLabels[1]} className="top-[5%] right-[6%] left-[6%] h-[60%] rotate-[-3deg]" />

        <div key={cycle} className={cn("absolute top-[9%] left-0 h-[74%] w-[90%] rotate-[-1.5deg]", cycle > 0 && "animate-label-drop")}>
          <ShippingLabel phase={phase} running={running} className="h-full" />
        </div>

        {phase >= 3 && (
          <div
            className={cn(
              "absolute top-0 left-[3%] z-[2] flex max-w-[86%] sm:top-auto sm:right-0 sm:bottom-[25%] sm:left-auto sm:max-w-[78%] items-start gap-2.5 rounded-lg rounded-tr-none bg-[#dcf8c6] px-3.5 py-2.5 text-[14px] leading-snug text-ink shadow-[4px_4px_0_0_var(--ink)]",
              running && "animate-in duration-300 fade-in zoom-in-95 slide-in-from-bottom-2"
            )}
          >
            <FaWhatsapp className="mt-0.5 size-[18px] flex-none text-whatsapp" />
            <span>
              <span className="block text-[11.5px] font-semibold text-[#0b6b3a]">{heroWhatsapp.sender}</span>
              {heroWhatsapp.message}
            </span>
          </div>
        )}

        <StoreBar phase={phase} running={running} className="absolute right-0 bottom-0 z-[2] w-[min(84%,460px)] shadow-[6px_6px_0_0_rgba(17,17,16,0.25)]" />
      </div>

      {sampleNote && <p className="absolute -bottom-7 left-0 text-[12px] text-fg-faint">{sampleNote}</p>}
    </div>
  );
}
