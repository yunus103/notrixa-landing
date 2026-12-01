"use client";

import { useState } from "react";
import type { CalculatorCostKey, CalculatorInputKey, CalculatorSection } from "@/types";
import { AnimatedNumber } from "./AnimatedNumber";
import { CalculatorField } from "./CalculatorField";
import { withUnit } from "./format";

const costKeys: CalculatorCostKey[] = ["outboundShipping", "returnShipping", "codFee", "adCost", "operations"];

// Segment colours follow the cost order; the two shipping legs share the blue family.
const segmentColors: Record<CalculatorCostKey, string> = {
  outboundShipping: "bg-accent",
  returnShipping: "bg-[#7fa2ff]",
  codFee: "bg-warn",
  adCost: "bg-bad",
  operations: "bg-fg-faint",
};

export function ReturnCostCalculator({ data }: { data: CalculatorSection }) {
  const [values, setValues] = useState<Record<CalculatorInputKey, number>>(() => ({
    outboundShipping: data.outboundShipping.defaultValue,
    returnShipping: data.returnShipping.defaultValue,
    codFee: data.codFee.defaultValue,
    adCost: data.adCost.defaultValue,
    operations: data.operations.defaultValue,
    monthlyOrders: data.monthlyOrders.defaultValue,
    returnRate: data.returnRate.defaultValue,
  }));
  const set = (key: CalculatorInputKey) => (value: number) => setValues((prev) => ({ ...prev, [key]: value }));

  const costs = costKeys.map((key) => ({ key, input: data[key], value: values[key] }));
  const perReturn = costs.reduce((sum, c) => sum + c.value, 0);
  const monthly = values.monthlyOrders * (values.returnRate / 100) * perReturn;
  const yearly = monthly * 12;
  // All TL amounts share the unit of the first cost input.
  const currency = data.outboundShipping.unit;

  return (
    <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-5">
      <form
        onSubmit={(e) => e.preventDefault()}
        className="flex flex-col divide-y divide-line rounded-2xl border border-line bg-surface-1 p-[clamp(20px,3vw,36px)]"
      >
        {costs.map(({ key, input, value }) => (
          <CalculatorField key={key} input={input} value={value} onChange={set(key)} className="lg:flex lg:flex-1 lg:flex-col lg:justify-center" />
        ))}
      </form>

      <div className="relative flex flex-col gap-7 overflow-hidden rounded-2xl border border-line bg-linear-to-b from-surface-2 to-surface-1 p-[clamp(20px,3vw,36px)]">
        <div>
          <p className="text-[15px] text-fg-muted">{data.perReturnLabel}</p>
          <p className="mt-2 font-mono text-[clamp(52px,7vw,96px)] leading-[0.95] font-medium tracking-[-0.05em] whitespace-nowrap tabular-nums">
            <AnimatedNumber value={perReturn} />
            <span className="ml-1.5 text-[0.42em] tracking-[-0.02em] text-fg-muted">{currency}</span>
          </p>
        </div>

        <figure>
          <figcaption className="mb-3 text-[13px] text-fg-muted">{data.breakdownLabel}</figcaption>
          <div aria-hidden="true" className="flex h-3.5 gap-0.5 overflow-hidden rounded-full bg-surface-4">
            {costs.map(({ key, value }) => (
              <span
                key={key}
                className={`${segmentColors[key]} block h-full min-w-0 motion-safe:transition-[flex-grow] motion-safe:duration-400 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]`}
                style={{ flexGrow: value || 0.001, flexBasis: 0 }}
              />
            ))}
          </div>
          <ul className="mt-4 grid gap-x-6 gap-y-2.5 font-mono text-[13px] sm:grid-cols-2">
            {costs.map(({ key, input, value }) => (
              <li key={key} className="flex min-w-0 items-center justify-between gap-3 text-fg-muted">
                <span className="flex min-w-0 items-center gap-2">
                  <span aria-hidden="true" className={`${segmentColors[key]} size-2 shrink-0 rounded-[3px]`} />
                  <span className="truncate">{input.legendLabel}</span>
                </span>
                <span className="shrink-0 text-fg tabular-nums">{withUnit(value, input.unit)}</span>
              </li>
            ))}
          </ul>
        </figure>

        <div className="divide-y divide-line border-t border-line pt-6">
          <CalculatorField input={data.monthlyOrders} value={values.monthlyOrders} onChange={set("monthlyOrders")} />
          <CalculatorField input={data.returnRate} value={values.returnRate} onChange={set("returnRate")} />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <LossBox label={data.monthlyLabel} value={monthly} unit={currency} />
          <LossBox label={data.yearlyLabel} value={yearly} unit={currency} highlight />
        </div>

        <p role="status" className="sr-only">
          {`${data.perReturnLabel}: ${withUnit(perReturn, currency)}. ${data.monthlyLabel}: ${withUnit(monthly, currency)}. ${data.yearlyLabel}: ${withUnit(yearly, currency)}.`}
        </p>

        {data.footnote && <p className="text-[12.5px] leading-normal text-fg-faint">{data.footnote}</p>}
      </div>
    </div>
  );
}

function LossBox({ label, value, unit, highlight }: { label: string; value: number; unit?: string; highlight?: boolean }) {
  return (
    <div
      className={`@container min-w-0 rounded-xl border px-[18px] py-4 ${
        highlight ? "border-accent/35 bg-accent-soft" : "border-line bg-surface-1"
      }`}
    >
      <p className="text-[13px] text-fg-muted">{label}</p>
      {/* Font scales with the box width so eight-digit yearly totals never overflow. */}
      <p className="mt-1.5 font-mono text-[clamp(18px,11cqi,34px)] leading-tight font-medium tracking-[-0.03em] whitespace-nowrap tabular-nums">
        <AnimatedNumber value={value} unit={unit} />
      </p>
    </div>
  );
}
