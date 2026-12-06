"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import type { CalculatorInput } from "@/types";
import { clamp, fillPercent, formatNumber, withUnit } from "./format";

interface CalculatorFieldProps {
  input: CalculatorInput;
  value: number;
  onChange: (value: number) => void;
  className?: string;
}

export function CalculatorField({ input, value, onChange, className }: CalculatorFieldProps) {
  const id = useId();
  const labelId = `${id}-label`;
  const hintId = `${id}-hint`;
  // Raw text while the visitor types; null shows the formatted committed value.
  const [draft, setDraft] = useState<string | null>(null);
  const { min, max, step, unit } = input;
  const commit = (next: number) => onChange(clamp(next, min, max));

  return (
    <div className={cn("py-4 first:pt-0 last:pb-0 [@media(max-height:800px)]:py-3", className)}>
      <div className="flex items-center justify-between gap-4">
        <label id={labelId} htmlFor={`${id}-number`} className="min-w-0 text-[15px] leading-snug font-semibold text-fg">
          {input.label}
        </label>
        <div className="flex h-10 shrink-0 items-center gap-1 rounded-sm border border-line-strong bg-surface-1 px-2.5 transition-colors focus-within:border-stage-3 focus-within:ring-1 focus-within:ring-stage-3">
          <input
            id={`${id}-number`}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            aria-describedby={input.hint ? hintId : undefined}
            value={draft ?? formatNumber(value)}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) => {
              const digits = e.target.value.replace(/\D/g, "");
              setDraft(digits);
              if (digits) commit(Number(digits));
            }}
            onBlur={() => setDraft(null)}
            onKeyDown={(e) => {
              if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
              e.preventDefault();
              setDraft(null);
              commit(value + (e.key === "ArrowUp" ? step : -step));
            }}
            className="h-full w-[7ch] bg-transparent text-right text-[15px] font-semibold text-fg tabular-nums outline-none"
          />
          {unit && <span className="text-sm text-fg-muted">{unit}</span>}
        </div>
      </div>
      {/* Hint stays in the DOM for aria-describedby; hidden visually on short screens to keep the calculator in one viewport. */}
      {input.hint && (
        <p id={hintId} className="mt-1 text-[12.5px] leading-snug text-fg-muted [@media(max-height:800px)]:sr-only">
          {input.hint}
        </p>
      )}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={clamp(value, min, max)}
        aria-labelledby={labelId}
        aria-describedby={input.hint ? hintId : undefined}
        aria-valuetext={withUnit(value, unit)}
        onChange={(e) => commit(Number(e.target.value))}
        style={{ "--p": fillPercent(value, min, max) } as React.CSSProperties}
        className="range-accent [--accent:var(--stage-3)] -mt-1 -mb-[18px] block touch-pan-y [&::-moz-range-thumb]:bg-stage-3 [&::-moz-range-thumb]:shadow-[0_0_0_3px_var(--surface-2)] [&::-webkit-slider-thumb]:bg-stage-3 [&::-webkit-slider-thumb]:shadow-[0_0_0_3px_var(--surface-2)] [&:focus-visible::-moz-range-thumb]:shadow-[0_0_0_3px_var(--bg),0_0_0_5px_var(--accent)] [&:focus-visible::-webkit-slider-thumb]:shadow-[0_0_0_3px_var(--bg),0_0_0_5px_var(--accent)]"
      />
    </div>
  );
}
