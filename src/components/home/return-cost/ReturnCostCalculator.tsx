"use client";

import { useEffect, useId, useState } from "react";
import { ButtonLink } from "@/components/site/ButtonLink";
import { saveCalcResult } from "@/lib/calc-handoff";
import { cn } from "@/lib/utils";
import type { CalculatorCostKey, CalculatorInputKey, CalculatorSection } from "@/types";
import { AnimatedNumber } from "./AnimatedNumber";
import { CalculatorField } from "./CalculatorField";
import { withUnit } from "./format";

const costKeys: CalculatorCostKey[] = ["outboundShipping", "returnShipping", "codFee", "adCost", "operations"];

// Segment colours follow the cost order; the two shipping legs share one blue at two strengths.
const segmentColors: Record<CalculatorCostKey, string> = {
  outboundShipping: "bg-link",
  returnShipping: "bg-link/45",
  codFee: "bg-warn",
  adCost: "bg-bad",
  operations: "bg-fg-faint",
};

// [@media(max-height:800px)] variants tighten spacing so the whole calculator fits one 14" laptop viewport.
export function ReturnCostCalculator({ data }: { data: CalculatorSection }) {
  const detailsId = useId();
  const [values, setValues] = useState<Record<CalculatorInputKey, number>>(() => ({
    outboundShipping: data.outboundShipping.defaultValue,
    returnShipping: data.returnShipping.defaultValue,
    codFee: data.codFee.defaultValue,
    adCost: data.adCost.defaultValue,
    operations: data.operations.defaultValue,
    monthlyOrders: data.monthlyOrders.defaultValue,
    returnRate: data.returnRate.defaultValue,
  }));
  // Pure defaults are not the visitor's numbers, so nothing is handed off until they touch an input.
  const [touched, setTouched] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const set = (key: CalculatorInputKey) => (value: number) => {
    setTouched(true);
    setValues((prev) => ({ ...prev, [key]: value }));
  };

  const costs = costKeys.map((key) => ({ key, input: data[key], value: values[key] }));
  const perReturn = costs.reduce((sum, c) => sum + c.value, 0);
  const monthly = values.monthlyOrders * (values.returnRate / 100) * perReturn;
  const yearly = monthly * 12;
  // All TL amounts share the unit of the first cost input.
  const currency = data.outboundShipping.unit;
  // Without a label there is nothing to put on the toggle, so the costs stay open on mobile.
  const collapsible = !!data.detailsLabel;
  const expanded = !collapsible || detailsOpen;

  useEffect(() => {
    if (!touched) return;
    const timer = setTimeout(() => {
      saveCalcResult({
        perReturn,
        monthlyLoss: Math.round(monthly),
        yearlyLoss: Math.round(yearly),
        monthlyOrders: values.monthlyOrders,
        returnRate: values.returnRate,
      });
    }, 300);
    return () => clearTimeout(timer);
  }, [touched, perReturn, monthly, yearly, values.monthlyOrders, values.returnRate]);

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-5">
      {/* Mobile leads with the result; the cost inputs follow under a disclosure. */}
      {/* Inputs sit in one calm outlined panel; only the result is a filled product-like card. */}
      <div className="order-last flex flex-col rounded-lg border border-line lg:order-none">
        {collapsible && (
          <button
            type="button"
            aria-expanded={detailsOpen}
            aria-controls={detailsId}
            onClick={() => setDetailsOpen((open) => !open)}
            className="flex min-h-14 items-center justify-between gap-4 rounded-lg px-5 text-left text-[15px] font-medium text-fg outline-none focus-visible:ring-2 focus-visible:ring-accent/50 lg:hidden"
          >
            {data.detailsLabel}
            <span className="flex items-center gap-3 text-sm text-fg-muted tabular-nums">
              {withUnit(perReturn, currency)}
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className={cn("size-4 motion-safe:transition-transform motion-safe:duration-300", detailsOpen && "rotate-180")}
              >
                <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </button>
        )}
        {/* grid-rows 0fr -> 1fr animates the height; visibility keeps collapsed inputs out of tab order and AT. */}
        <div
          id={detailsId}
          className={cn(
            "grid motion-safe:transition-[grid-template-rows,visibility] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]",
            "lg:visible lg:flex-1 lg:grid-rows-[1fr]",
            expanded ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
          )}
        >
          <div className="min-h-0 overflow-hidden lg:flex lg:flex-col">
            <form
              onSubmit={(e) => e.preventDefault()}
              className={cn(
                "flex flex-col divide-y divide-line px-5 pb-5 lg:flex-1 lg:p-[clamp(20px,2.4vw,32px)]",
                collapsible ? "pt-1" : "pt-5",
                "[@media(max-height:800px)]:lg:p-5"
              )}
            >
              {costs.map(({ key, input, value }) => (
                <CalculatorField key={key} input={input} value={value} onChange={set(key)} className="lg:flex lg:flex-1 lg:flex-col lg:justify-center" />
              ))}
            </form>
          </div>
        </div>
      </div>

      <div
        className={cn(
          "flex flex-col gap-6 rounded-lg border border-line bg-surface-2 p-5 sm:p-[clamp(20px,2.4vw,32px)]",
          "[@media(max-height:800px)]:gap-4 [@media(max-height:800px)]:sm:p-5"
        )}
      >
        <div>
          <p className="text-[15px] text-fg-muted">{data.perReturnLabel}</p>
          <p
            className={cn(
              "mt-2 text-[clamp(44px,5.6vw,72px)] leading-none font-semibold tracking-[-0.022em] whitespace-nowrap tabular-nums",
              "[@media(max-height:800px)]:mt-1 [@media(max-height:800px)]:text-[clamp(40px,4.4vw,56px)]"
            )}
          >
            <AnimatedNumber value={perReturn} />
            <span className="ml-1.5 text-[0.42em] font-medium tracking-normal text-fg-muted">{currency}</span>
          </p>
        </div>

        <figure>
          <figcaption className="mb-2.5 text-[13px] text-fg-muted">{data.breakdownLabel}</figcaption>
          <div aria-hidden="true" className="flex h-3 gap-0.5 overflow-hidden rounded-sm bg-surface-4">
            {costs.map(({ key, value }) => (
              <span
                key={key}
                className={`${segmentColors[key]} block h-full min-w-0 motion-safe:transition-[flex-grow] motion-safe:duration-400 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]`}
                style={{ flexGrow: value || 0.001, flexBasis: 0 }}
              />
            ))}
          </div>
          <ul className="mt-3 grid gap-x-6 gap-y-1.5 text-[13px] sm:grid-cols-2">
            {costs.map(({ key, input, value }) => (
              <li key={key} className="flex min-w-0 items-center justify-between gap-3 text-fg-muted">
                <span className="flex min-w-0 items-center gap-2">
                  <span aria-hidden="true" className={`${segmentColors[key]} size-2 shrink-0 rounded-[2px]`} />
                  <span className="truncate">{input.legendLabel}</span>
                </span>
                <span className="shrink-0 text-fg tabular-nums">{withUnit(value, input.unit)}</span>
              </li>
            ))}
          </ul>
        </figure>

        {/* Side by side on wide screens: saves a full row of height on 14" laptops. */}
        <div className="divide-y divide-line border-t border-line pt-4 xl:grid xl:grid-cols-2 xl:items-end xl:gap-x-6 xl:divide-y-0 [@media(max-height:800px)]:pt-3">
          <CalculatorField input={data.monthlyOrders} value={values.monthlyOrders} onChange={set("monthlyOrders")} className="xl:py-0!" />
          <CalculatorField input={data.returnRate} value={values.returnRate} onChange={set("returnRate")} className="xl:py-0!" />
        </div>

        <div className="grid grid-cols-2 gap-6 border-t border-line pt-4 [@media(max-height:800px)]:pt-3">
          <LossFigure label={data.monthlyLabel} value={monthly} unit={currency} />
          <LossFigure label={data.yearlyLabel} value={yearly} unit={currency} highlight />
        </div>

        <p role="status" className="sr-only">
          {`${data.perReturnLabel}: ${withUnit(perReturn, currency)}. ${data.monthlyLabel}: ${withUnit(monthly, currency)}. ${data.yearlyLabel}: ${withUnit(yearly, currency)}.`}
        </p>

        {(data.resultCta || data.footnote) && (
          <div className="mt-auto flex flex-col gap-3">
            {data.resultCta && (
              <ButtonLink button={data.resultCta} className="h-auto min-h-11 w-full py-2.5 text-center whitespace-normal" />
            )}
            {data.footnote && <p className="hidden text-[12px] leading-normal text-fg-faint lg:block">{data.footnote}</p>}
          </div>
        )}
      </div>

      {/* Mobile: the disclaimer closes the block, below the cost disclosure. */}
      {data.footnote && <p className="order-last text-[12px] leading-normal text-fg-faint lg:hidden">{data.footnote}</p>}
    </div>
  );
}

// Plain figures on the card, no inner boxes; the yearly total carries the warn colour.
function LossFigure({ label, value, unit, highlight }: { label: string; value: number; unit?: string; highlight?: boolean }) {
  return (
    <div className="@container min-w-0">
      <p className="text-[13px] text-fg-muted">{label}</p>
      {/* Font scales with the column width so eight-digit yearly totals never overflow. */}
      <p
        className={cn(
          "mt-1 leading-tight font-semibold tracking-[-0.022em] whitespace-nowrap tabular-nums",
          highlight ? "text-[clamp(18px,12.5cqi,36px)] text-warn" : "text-[clamp(16px,10cqi,28px)] text-fg"
        )}
      >
        <AnimatedNumber value={value} unit={unit} />
      </p>
    </div>
  );
}
