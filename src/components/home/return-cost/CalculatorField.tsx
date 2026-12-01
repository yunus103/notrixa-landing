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
    <div className={cn("py-5 first:pt-0 last:pb-0", className)}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 pt-1">
          <label id={labelId} htmlFor={`${id}-number`} className="block text-[15px] leading-snug font-medium text-fg">
            {input.label}
          </label>
          {input.hint && (
            <p id={hintId} className="mt-1 text-[12.5px] leading-snug text-fg-muted">
              {input.hint}
            </p>
          )}
        </div>
        <div className="flex h-10 shrink-0 items-center gap-1 rounded-[9px] border border-line-strong bg-surface-1 px-2.5 font-mono transition-colors focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/30">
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
            className="h-full w-[7ch] bg-transparent text-right text-[15px] font-medium text-fg tabular-nums outline-none"
          />
          {unit && <span className="text-sm text-fg-muted">{unit}</span>}
        </div>
      </div>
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
        className="range-accent mt-4 block touch-pan-y [&:focus-visible::-moz-range-thumb]:shadow-[0_0_0_3px_var(--bg),0_0_0_5px_var(--accent)] [&:focus-visible::-webkit-slider-thumb]:shadow-[0_0_0_3px_var(--bg),0_0_0_5px_var(--accent)]"
      />
    </div>
  );
}
