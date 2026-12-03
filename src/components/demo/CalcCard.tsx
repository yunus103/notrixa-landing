"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { formatNumber } from "@/components/home/return-cost/format";
import type { DemoPage } from "@/types";
import { useCalcResult } from "./useCalcResult";

type CalcCardLabels = NonNullable<DemoPage["calcCard"]>;

// Shown only when the visitor used the homepage calculator in this tab. The result
// lives in sessionStorage, so the card appears after hydration and fades in.
export function CalcCard({ labels }: { labels: CalcCardLabels }) {
  const result = useCalcResult();
  const reduceMotion = useReducedMotion();
  if (!result) {
    if (!labels.promptText && !labels.promptLabel) return null;
    return (
      <div className="flex flex-col items-start gap-2 rounded-2xl border border-line bg-surface-2 px-5 py-4">
        {labels.promptText && <p className="text-[13px] leading-relaxed text-fg-muted">{labels.promptText}</p>}
        {labels.promptLabel && (
          <Link href="/#iade-maliyeti" className="cursor-pointer text-[13px] font-medium text-fg underline underline-offset-4 hover:text-accent">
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
      className="rounded-2xl border border-[color-mix(in_oklab,var(--warn)_22%,var(--line))] bg-surface-2 bg-[radial-gradient(120%_90%_at_100%_0%,color-mix(in_oklab,var(--warn)_9%,transparent),transparent_65%)] p-5 sm:p-6"
    >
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
          <span className="font-mono text-fg tabular-nums">{formatNumber(result.monthlyOrders)}</span> {labels.ordersLabel}
        </li>
        <li className="rounded-lg bg-surface-3 px-2.5 py-1.5 text-fg-faint">
          <span className="font-mono text-fg tabular-nums">%{result.returnRate.toLocaleString("tr-TR")}</span> {labels.returnRateLabel}
        </li>
      </ul>

      {labels.note && <p className="mt-4 text-[13px] leading-relaxed text-fg-faint">{labels.note}</p>}
    </motion.section>
  );
}
