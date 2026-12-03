"use client";

import { useSyncExternalStore } from "react";
import { readCalcResult, readCalcResultOnServer, subscribeCalcResult } from "@/lib/calc-handoff";
import { cn } from "@/lib/utils";
import { withUnit } from "../return-cost/format";

interface FinalCtaCardProps {
  /** Copy with a {yearly} placeholder, shown only once the visitor has used the calculator. */
  calcLine?: string;
  children: React.ReactNode;
}

// The card stays single-column until there is a calculator result to show,
// so the right side is never filled with filler content.
export function FinalCtaCard({ calcLine, children }: FinalCtaCardProps) {
  const result = useSyncExternalStore(subscribeCalcResult, readCalcResult, readCalcResultOnServer);
  const showResult = !!calcLine && !!result && result.yearlyLoss > 0;

  return (
    <div
      className={cn(
        "relative grid gap-10 overflow-hidden rounded-3xl border border-line bg-surface-2 bg-accent-glow p-[clamp(28px,6vw,80px)]",
        showResult && "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-14"
      )}
    >
      {/* Hairline highlight along the top edge */}
      <span aria-hidden className="absolute inset-x-[10%] top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.22),transparent)]" />
      <div>{children}</div>
      {showResult && <CalcResultPanel line={calcLine} yearly={withUnit(result.yearlyLoss, "₺")} />}
    </div>
  );
}

function CalcResultPanel({ line, yearly }: { line: string; yearly: string }) {
  const [before, ...rest] = line.split("{yearly}");
  // An editor who removed the placeholder still gets the figure, after their sentence.
  const after = rest.length ? rest.join(yearly) : "";

  return (
    <p className="@container rounded-2xl border border-accent/30 bg-bg/40 p-[clamp(22px,3vw,36px)] text-[17px] leading-snug text-fg-muted motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500">
      {before.trim()}
      {/* Font follows the panel width so eight-digit totals never overflow. */}
      <span className="text-chrome my-3 block font-mono text-[clamp(28px,13cqi,64px)] leading-none font-medium tracking-[-0.04em] whitespace-nowrap tabular-nums">
        {yearly}
      </span>
      {after.trim()}
    </p>
  );
}
