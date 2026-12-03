"use client";

import { useSyncExternalStore } from "react";
import { Card } from "@/components/site/Card";
import { StatusTag } from "@/components/site/StatusTag";
import { ctaOrder, mockLabels } from "@/content/scenarios";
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

// The right side shows one store order receiving the Notrixa stamp; the visitor's yearly
// figure joins above it once the calculator has been used.
export function FinalCtaBand({ calcLine, children }: FinalCtaBandProps) {
  const result = useSyncExternalStore(
    subscribeCalcResult,
    readCalcResult,
    readCalcResultOnServer,
  );
  const showResult = !!calcLine && !!result && result.yearlyLoss > 0;

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
      <div>{children}</div>
      <div className="flex min-w-0 flex-col gap-8">
        {showResult && (
          <CalcResultLine
            line={calcLine}
            yearly={withUnit(result.yearlyLoss, "₺")}
          />
        )}
        <OrderPreview />
      </div>
    </div>
  );
}

function CalcResultLine({ line, yearly }: { line: string; yearly: string }) {
  const [before, ...rest] = line.split("{yearly}");
  // An editor who removed the placeholder still gets the figure, after their sentence.
  const after = rest.length ? rest.join(yearly) : "";

  return (
    <p className="@container text-[17px] leading-snug text-fg-muted motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300">
      {before.trim()}
      {/* Font follows the column width so eight-digit totals never overflow. */}
      <span className="my-3 block text-[clamp(28px,12cqi,56px)] leading-none font-semibold tracking-[-0.022em] whitespace-nowrap text-warn tabular-nums">
        {yearly}
      </span>
      {after.trim()}
    </p>
  );
}

function OrderPreview() {
  return (
    <div aria-hidden>
      <Card>
        <p className="border-b border-line px-4 py-3 text-sm font-medium text-fg">
          {mockLabels.store}
        </p>
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-2 px-4 py-3.5">
          <p className="font-mono text-sm font-medium text-fg">
            {ctaOrder.orderNo}
          </p>
          <p className="font-mono text-sm text-fg-muted tabular-nums">
            {ctaOrder.total}
          </p>
          <p className="truncate text-sm text-fg-muted">
            {ctaOrder.customer}{" "}
            <span className="text-fg-faint">{ctaOrder.city}</span>
          </p>
          <StatusTag tone="ok" stamp>
            {ctaOrder.tag}
          </StatusTag>
        </div>
      </Card>
    </div>
  );
}
