"use client";

import { useSyncExternalStore } from "react";
import { readCalcResult, readCalcResultOnServer, subscribeCalcResult } from "@/lib/calc-handoff";
import { cn } from "@/lib/utils";
import { withUnit } from "../return-cost/format";

interface FinalCtaBandProps {
  /** Copy with a {yearly} placeholder, shown only once the visitor has used the calculator. */
  calcLine?: string;
  children: React.ReactNode;
}

// Stays single-column until there is a calculator result to show,
// so the right side is never filled with filler content.
export function FinalCtaBand({ calcLine, children }: FinalCtaBandProps) {
  const result = useSyncExternalStore(subscribeCalcResult, readCalcResult, readCalcResultOnServer);
  const showResult = !!calcLine && !!result && result.yearlyLoss > 0;

  return (
    <div className={cn("grid gap-10", showResult && "lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center lg:gap-16")}>
      <div>{children}</div>
      {showResult && <CalcResultLine line={calcLine} yearly={withUnit(result.yearlyLoss, "₺")} />}
    </div>
  );
}

function CalcResultLine({ line, yearly }: { line: string; yearly: string }) {
  const [before, ...rest] = line.split("{yearly}");
  // An editor who removed the placeholder still gets the figure, after their sentence.
  const after = rest.length ? rest.join(yearly) : "";

  return (
    <p className="@container border-t border-line pt-8 text-[17px] leading-snug text-fg-muted motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
      {before.trim()}
      {/* Font follows the column width so eight-digit totals never overflow. */}
      <span className="my-3 block text-[clamp(28px,12cqi,56px)] leading-none font-semibold tracking-[-0.022em] whitespace-nowrap text-warn tabular-nums">
        {yearly}
      </span>
      {after.trim()}
    </p>
  );
}
