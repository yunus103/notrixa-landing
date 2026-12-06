"use client";

import { useSyncExternalStore } from "react";
import { Station, type Stage } from "@/components/site/Station";
import { heroStations, type HeroStationId } from "@/content/hero";
import { ctaOrder } from "@/content/scenarios";
import {
  readCalcResult,
  readCalcResultOnServer,
  subscribeCalcResult,
} from "@/lib/calc-handoff";
import { withUnit } from "../return-cost/format";

interface FinalCtaBandProps {
  /** Copy with a {yearly} placeholder, shown only once the visitor has used the calculator. */
  calcLine?: string;
  children: React.ReactNode;
}

// The right side is the line arriving: one order's route ends at a terminal station, with the result written to
// the store beneath it; the visitor's yearly figure joins above once the calculator has been used.
export function FinalCtaBand({ calcLine, children }: FinalCtaBandProps) {
  const result = useSyncExternalStore(
    subscribeCalcResult,
    readCalcResult,
    readCalcResultOnServer,
  );
  const showResult = !!calcLine && !!result && result.yearlyLoss > 0;

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
      <div>{children}</div>
      <div className="flex min-w-0 flex-col gap-8">
        {showResult && (
          <CalcResultLine
            line={calcLine}
            yearly={withUnit(result.yearlyLoss, "₺")}
          />
        )}
        <Route />
        <OrderResult />
      </div>
    </div>
  );
}

function CalcResultLine({ line, yearly }: { line: string; yearly: string }) {
  const [before, ...rest] = line.split("{yearly}");
  // An editor who removed the placeholder still gets the figure, after their sentence.
  const after = rest.length ? rest.join(yearly) : "";

  return (
    <p className="@container text-[17px] leading-snug font-medium text-fg-muted motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300">
      {before.trim()}
      {/* Font follows the column width so eight-digit totals never overflow. */}
      <span className="my-3 block text-[clamp(28px,12cqi,56px)] leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap text-bad tabular-nums">
        {yearly}
      </span>
      {after.trim()}
    </p>
  );
}

const routeStops: { id: HeroStationId; stage: Stage; kind: "stop" | "call" | "terminal" }[] = [
  { id: "start", stage: 1, kind: "stop" },
  { id: "onay", stage: 1, kind: "call" },
  { id: "yola", stage: 2, kind: "stop" },
  { id: "end", stage: 2, kind: "terminal" },
];

// One order's route, from the store to the door, ending at a terminal station.
function Route() {
  return (
    <ol aria-hidden className="grid grid-cols-4">
      {routeStops.map((stop, i) => (
        <li key={stop.id} className="relative flex flex-col items-start gap-3">
          {i < routeStops.length - 1 && (
            <span
              className={`absolute top-[calc(var(--disc)/2-1.5px)] left-0 h-[3px] w-full ${
                routeStops[i + 1].stage === 2 ? "bg-stage-2" : "bg-stage-1"
              }`}
              style={{ "--disc": stop.kind === "terminal" ? "2rem" : "1.25rem" } as React.CSSProperties}
            />
          )}
          <Station
            stage={stop.stage}
            kind={stop.kind}
            size={stop.kind === "terminal" ? "lg" : "md"}
            reached={stop.kind !== "terminal"}
            className="relative"
          />
          <span className="pr-2 text-[14px] leading-tight font-semibold">{heroStations[stop.id].label}</span>
        </li>
      ))}
    </ol>
  );
}

function OrderResult() {
  return (
    <div aria-hidden className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-5 text-[15px]">
      <span className="font-mono tabular-nums text-fg-muted">{ctaOrder.orderNo}</span>
      <span className="font-semibold">
        {ctaOrder.customer}, {ctaOrder.city}
      </span>
      <span className="status-chip text-stage-1">{ctaOrder.tag}</span>
    </div>
  );
}
