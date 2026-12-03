"use client";

import { useSyncExternalStore } from "react";
import { RubberStamp } from "@/components/site/RubberStamp";
import { heroCall, heroLabel } from "@/content/hero";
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

// The right side shows one cash-on-delivery label carrying the team's stamp; the visitor's yearly
// figure joins above it once the calculator has been used.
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
    <p className="@container text-[17px] leading-snug font-medium text-fg-muted motion-safe:animate-in motion-safe:fade-in motion-safe:duration-300">
      {before.trim()}
      {/* Font follows the column width so eight-digit totals never overflow. */}
      <span className="my-3 block text-[clamp(28px,12cqi,56px)] leading-none font-extrabold tracking-[-0.03em] whitespace-nowrap text-bad tabular-nums [font-stretch:108%]">
        {yearly}
      </span>
      {after.trim()}
    </p>
  );
}

// Fixed widths so server and client draw the same barcode; bars at even indexes, gaps at odd ones.
const barcode = [2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 1, 3];
const barcodeBars = barcode.map((w, i) => ({ w, x: barcode.slice(0, i).reduce((a, b) => a + b, 0) })).filter((_, i) => i % 2 === 0);
const barcodeWidth = barcode.reduce((a, b) => a + b, 0);

const rule = "border-b-[1.5px] border-dashed border-line-strong";

// The single big stamp of this view, pressed over the label's right edge like real ink.
function OrderPreview() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[480px] pr-3 lg:mr-0">
      <div className="flex flex-col rounded-[4px] border-[1.5px] border-ink bg-surface-2 text-fg shadow-[8px_8px_0_0_var(--ink)] sm:rotate-[-2deg]">
        <div className="flex h-10 items-center justify-between gap-3 rounded-t-[2px] bg-ink px-4 sm:h-11 sm:px-5">
          <span className="type-stamp truncate text-[12.5px] text-signal sm:text-[13.5px]">{heroLabel.kind}</span>
          <span className="flex-none font-mono text-[13px] text-label tabular-nums">{ctaOrder.orderNo}</span>
        </div>
        <div className={`grid grid-cols-[minmax(0,1fr)_auto] gap-4 px-4 py-4 sm:px-5 sm:py-5 ${rule}`}>
          <div className="min-w-0">
            <p className="text-[12px] text-fg-faint">{heroLabel.recipient}</p>
            <p className="mt-1 truncate text-[clamp(24px,2.3vw,32px)] leading-none font-extrabold tracking-[-0.02em] [font-stretch:108%]">
              {ctaOrder.customer}
            </p>
            <p className="mt-1.5 text-[14px] text-fg-muted">{ctaOrder.city}</p>
          </div>
          <div className="text-right">
            <p className="text-[12px] text-fg-faint">{heroLabel.collect}</p>
            <p className="mt-1 font-mono text-[clamp(17px,1.6vw,21px)] leading-none font-semibold tabular-nums">{ctaOrder.total}</p>
          </div>
        </div>
        <div className="px-4 py-4 sm:px-5">
          <svg viewBox={`0 0 ${barcodeWidth} 10`} preserveAspectRatio="none" className="h-11 w-[48%] max-w-[210px] fill-ink">
            {barcodeBars.map((bar) => (
              <rect key={bar.x} x={bar.x} width={bar.w} height="10" />
            ))}
          </svg>
        </div>
      </div>
      <span className="pointer-events-none absolute right-0 bottom-[8%] mix-blend-multiply sm:-right-3">
        <RubberStamp size="lg" rotate={-9} note={heroCall.caller} className="text-[24px] sm:text-[clamp(26px,3vw,36px)]">
          {ctaOrder.tag.replace(/^Notrixa:\s*/, "")}
        </RubberStamp>
      </span>
    </div>
  );
}
