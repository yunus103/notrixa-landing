"use client";

import { motion, useReducedMotion } from "framer-motion";
import { calcMeta } from "@/content/demo";
import { formatNumber } from "@/components/home/return-cost/format";
import type { DemoPage } from "@/types";
import { useCalcResult } from "./useCalcResult";

type CalcCardLabels = NonNullable<DemoPage["calcCard"]>;

// Shown only when the visitor used the homepage calculator in this tab. The result
// lives in sessionStorage, so the card appears after hydration and fades in.
export function CalcCard({ labels }: { labels: CalcCardLabels }) {
  const result = useCalcResult();
  const reduceMotion = useReducedMotion();
  if (!result) return null;

  return (
    <motion.section
      aria-labelledby="demo-calc-title"
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative overflow-hidden rounded-2xl border border-line bg-surface-2 p-5 sm:p-6"
    >
      <span aria-hidden className="absolute inset-y-0 left-0 w-0.5 bg-warn/70" />
      <h2 id="demo-calc-title" className="text-[15px] font-semibold text-fg">
        {labels.title}
      </h2>

      <div className="mt-4 flex flex-wrap items-end gap-x-8 gap-y-4">
        <div className="flex min-w-0 flex-col gap-1">
          <span className="text-[13px] text-fg-muted">{labels.yearlyLabel}</span>
          <span className="font-mono text-[clamp(30px,3.4vw,40px)] leading-none font-semibold tracking-[-0.03em] text-warn tabular-nums">
            {formatNumber(result.yearlyLoss)} ₺
          </span>
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <span className="text-[13px] text-fg-muted">{labels.monthlyLabel}</span>
          <span className="font-mono text-xl leading-none font-medium text-fg tabular-nums">{formatNumber(result.monthlyLoss)} ₺</span>
        </div>
      </div>

      <ul className="mt-5 flex flex-wrap gap-2 text-[13px]">
        <li className="rounded-lg bg-surface-3 px-2.5 py-1.5 text-fg-faint">
          <span className="font-mono text-fg tabular-nums">{formatNumber(result.monthlyOrders)}</span> {calcMeta.ordersUnit}
        </li>
        <li className="rounded-lg bg-surface-3 px-2.5 py-1.5 text-fg-faint">
          <span className="font-mono text-fg tabular-nums">%{result.returnRate.toLocaleString("tr-TR")}</span> {calcMeta.returnRateUnit}
        </li>
      </ul>

      {labels.note && <p className="mt-4 text-[13px] leading-relaxed text-fg-faint">{labels.note}</p>}
    </motion.section>
  );
}
