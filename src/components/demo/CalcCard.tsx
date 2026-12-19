"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { formatNumber } from "@/components/home/return-cost/format";
import type { DemoPage } from "@/types";
import { useCalcResult } from "./useCalcResult";

type CalcCardLabels = NonNullable<DemoPage["calcCard"]>;

// Shown only when the visitor used the homepage calculator in this tab. The result
// lives in sessionStorage, so the card appears after hydration and fades in.
// Renders as one block of the demo page's ink proof panel (the panel draws the frame and rules).
export function CalcCard({ labels }: { labels: CalcCardLabels }) {
  const result = useCalcResult();
  const reduceMotion = useReducedMotion();
  if (!result) {
    if (!labels.promptText && !labels.promptLabel) return null;
    return (
      <div className="flex flex-col items-start gap-2 px-5 py-5 sm:px-7">
        {labels.promptText && <p className="text-[14px] leading-relaxed text-fg-muted">{labels.promptText}</p>}
        {labels.promptLabel && (
          <Link href="/#iade-maliyeti" prefetch={false} className="cursor-pointer text-[14px] font-semibold text-link underline decoration-[1.5px] underline-offset-4 hover:decoration-transparent">
            {labels.promptLabel} →
          </Link>
        )}
      </div>
    );
  }

  return (
    <motion.section
      aria-labelledby="demo-calc-title"
      initial={reduceMotion ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="p-5 sm:p-7"
    >
      <h2 id="demo-calc-title" className="type-h3 text-fg">
        {labels.title}
      </h2>

      <div className="mt-4 flex flex-wrap items-end gap-x-8 gap-y-4">
        <div className="flex min-w-0 flex-col gap-1">
          <span className="text-[13px] text-fg-muted">{labels.yearlyLabel}</span>
          <span className="text-[clamp(32px,3.6vw,44px)] leading-none font-extrabold tracking-[-0.03em] text-bad tabular-nums">
            {formatNumber(result.yearlyLoss)} ₺
          </span>
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <span className="text-[13px] text-fg-muted">{labels.monthlyLabel}</span>
          <span className="text-xl leading-none font-bold text-fg tabular-nums">{formatNumber(result.monthlyLoss)} ₺</span>
        </div>
      </div>

      <ul className="mt-5 flex flex-wrap gap-2 text-[13px]">
        <li className="rounded-sm border border-line px-2.5 py-1.5 text-fg-muted">
          <span className="font-semibold text-fg tabular-nums">{formatNumber(result.monthlyOrders)}</span> {labels.ordersLabel}
        </li>
        <li className="rounded-sm border border-line px-2.5 py-1.5 text-fg-muted">
          <span className="font-semibold text-fg tabular-nums">%{result.returnRate.toLocaleString("tr-TR")}</span> {labels.returnRateLabel}
        </li>
      </ul>

      {labels.note && <p className="mt-4 text-[13px] leading-relaxed text-fg-faint">{labels.note}</p>}
    </motion.section>
  );
}
