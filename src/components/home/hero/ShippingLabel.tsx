import { Check, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { RubberStamp } from "@/components/site/RubberStamp";
import { heroCall, heroLabel, heroOrder, heroStamp, type FlowPhase } from "@/content/hero";

// Fixed values so server and client draw the same waveform and barcode.
const wave = [0.35, 0.6, 0.9, 0.5, 0.75, 1, 0.55, 0.3, 0.65, 0.95, 0.7, 0.4, 0.8, 0.55, 0.9, 0.45, 0.6, 0.35];
const barcode = [2, 1, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 1, 2];

// Bars at even indexes, gaps at odd ones; x positions are the running sum of widths.
const barcodeBars = barcode.map((w, i) => ({ w, x: barcode.slice(0, i).reduce((a, b) => a + b, 0) })).filter((_, i) => i % 2 === 0);
const barcodeWidth = barcode.reduce((a, b) => a + b, 0);

function Barcode({ className }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${barcodeWidth} 10`} preserveAspectRatio="none" className={cn("fill-current", className)}>
      {barcodeBars.map((bar) => (
        <rect key={bar.x} x={bar.x} width={bar.w} height="10" />
      ))}
    </svg>
  );
}

const rule = "border-b-[1.5px] border-dashed border-line-strong";

interface ShippingLabelProps {
  phase: FlowPhase;
  /** Animations run only while true (in view, tab visible, motion allowed). */
  running: boolean;
  className?: string;
}

/** The focal order drawn as a cash-on-delivery shipping label; the team's stamp lands on it at phase 2. */
export function ShippingLabel({ phase, running, className }: ShippingLabelProps) {
  const calling = phase === 1;
  const done = phase >= 2;

  return (
    <div
      className={cn(
        "relative flex flex-col rounded-[4px] border-[1.5px] border-ink bg-surface-2 text-fg shadow-[8px_8px_0_0_var(--ink)]",
        phase === 2 && running && "animate-thud",
        className
      )}
    >
      <div className="flex h-10 flex-none items-center justify-between rounded-t-[2px] bg-ink px-4 sm:h-11 sm:px-5">
        <span className="type-stamp text-[12.5px] text-signal sm:text-[13.5px]">{heroLabel.kind}</span>
        <span className="font-mono text-[13px] text-label tabular-nums">#{heroOrder.id}</span>
      </div>

      <div className={cn("grid grid-cols-[minmax(0,1fr)_auto] gap-4 px-4 py-4 sm:px-5 sm:py-5", rule)}>
        <div className="min-w-0">
          <p className="text-[12px] text-fg-faint">{heroLabel.recipient}</p>
          <p className="mt-1 truncate text-[clamp(24px,2.3vw,32px)] leading-none font-extrabold tracking-[-0.02em] [font-stretch:108%]">
            {heroOrder.customer}
          </p>
          <p className="mt-1.5 text-[14px] text-fg-muted">
            {heroOrder.district}, {heroOrder.city}
          </p>
        </div>
        <div className="text-right">
          <p className="text-[12px] text-fg-faint">{heroLabel.collect}</p>
          <p className="mt-1 font-mono text-[clamp(19px,1.8vw,24px)] leading-none font-semibold tabular-nums">{heroOrder.amount}</p>
        </div>
      </div>

      {/* Call row. Status text and waveform/outcome share fixed slots so the label never changes height. */}
      <div className={cn("flex items-center gap-3 px-4 py-3.5 sm:px-5 sm:py-4", rule)}>
        <span
          className={cn(
            "grid size-10 flex-none place-items-center rounded-full transition-colors duration-300",
            calling ? "bg-ok text-surface-2" : done ? "bg-ink text-signal" : "bg-surface-3 text-fg-faint"
          )}
        >
          {done ? <Check className="size-5" strokeWidth={3} /> : <Phone className="size-[18px]" strokeWidth={2.4} />}
        </span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate text-[15px] font-bold">
            {done ? heroCall.confirmed : calling ? heroCall.calling : heroCall.queued}
          </span>
          <span className="block truncate text-[12.5px] text-fg-muted">{done ? heroCall.outcome : heroCall.caller}</span>
        </span>
        <span aria-hidden className={cn("hidden h-7 w-[92px] items-center gap-[3px] min-[400px]:flex", done && "invisible")}>
          {wave.map((h, i) => (
            <i
              key={i}
              className={cn(
                "h-full flex-1 rounded-full",
                calling ? "animate-wave bg-ok" : "bg-surface-4",
                (!calling || !running) && "[animation-play-state:paused]"
              )}
              style={{ transform: calling ? `scaleY(${h})` : "scaleY(0.2)", animationDelay: `${i * -0.09}s` }}
            />
          ))}
        </span>
      </div>

      <div className="flex flex-1 items-end justify-between gap-4 px-4 pt-4 pb-4 sm:px-5">
        <div className="min-w-0">
          <p className="text-[12px] text-fg-faint">{heroLabel.tracking}</p>
          <p className="mt-1 font-mono text-[13px] tracking-[0.06em] tabular-nums">{heroOrder.tracking}</p>
        </div>
        <Barcode className="h-[clamp(36px,6svh,56px)] w-[44%] max-w-[220px] flex-none text-ink" />
      </div>

      {done && (
        <RubberStamp
          size="lg"
          rotate={-9}
          note={heroStamp.note}
          slam={running && phase === 2}
          className="pointer-events-none absolute top-[55%] right-[6%] text-[22px] mix-blend-multiply sm:top-[42%] sm:right-[7%] sm:text-[clamp(26px,3vw,36px)]"
        >
          {heroStamp.label}
        </RubberStamp>
      )}
    </div>
  );
}
