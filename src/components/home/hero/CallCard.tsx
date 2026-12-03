import { Check, Phone } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatusTag } from "@/components/site/StatusTag";
import { heroCall, heroOrder, type FlowPhase } from "@/content/hero";

// Fixed bar heights (0–1) so server and client draw the same waveform.
const bars = [0.35, 0.6, 0.9, 0.5, 0.75, 1, 0.55, 0.3, 0.65, 0.95, 0.7, 0.4, 0.8, 0.55, 0.9, 0.45, 0.6, 0.35, 0.7, 0.5];

interface CallCardProps {
  phase: FlowPhase;
  /** Animations run only while true (in view, tab visible, motion allowed). */
  running: boolean;
}

export function CallCard({ phase, running }: CallCardProps) {
  const calling = phase === 1;
  const done = phase >= 2;

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-line bg-surface-2 p-3">
      <div className="flex items-center justify-between gap-2 text-[12.5px]">
        <span>{heroCall.title}</span>
        {done ? (
          <StatusTag tone="ok">
            <Check className="size-3" strokeWidth={2.75} />
            {heroCall.confirmed}
          </StatusTag>
        ) : calling ? (
          <StatusTag tone="accent">
            <span className={cn("live-dot text-[#9db8ff]", !running && "[animation-play-state:paused]")} />
            {heroCall.calling}
          </StatusTag>
        ) : (
          <StatusTag tone="neutral">{heroCall.queued}</StatusTag>
        )}
      </div>

      <div className="flex items-center gap-2.5">
        <span className="grid size-8 flex-none place-items-center rounded-full bg-surface-4 font-mono text-[11px] text-fg-muted">
          {heroOrder.initials}
        </span>
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate text-[13px]">{heroOrder.customer}</span>
          <span className="block truncate text-[11px] text-fg-muted">{heroCall.caller}</span>
        </span>
        <span
          className={cn(
            "grid size-7 flex-none place-items-center rounded-full transition-colors duration-500",
            calling ? "bg-accent text-on-accent" : done ? "bg-[color-mix(in_oklab,var(--ok)_16%,transparent)] text-ok" : "bg-surface-3 text-fg-faint"
          )}
        >
          <Phone className="size-3.5" strokeWidth={2.25} />
        </span>
      </div>

      {/* Waveform and outcome share one slot so the card height never changes. */}
      <div className="relative h-7">
        <div
          className={cn(
            "absolute inset-0 flex items-center gap-[3px] transition-opacity duration-500",
            done && "opacity-0"
          )}
        >
          {bars.map((h, i) => (
            <i
              key={i}
              className={cn(
                "h-full flex-1 rounded-full transition-[transform,background-color] duration-500",
                calling ? "animate-wave bg-accent" : "bg-surface-4",
                (!calling || !running) && "[animation-play-state:paused]"
              )}
              style={{ transform: calling ? `scaleY(${h})` : "scaleY(0.18)", animationDelay: `${i * -0.09}s` }}
            />
          ))}
        </div>
        <p
          className={cn(
            "absolute inset-0 flex items-center gap-1.5 text-[11.5px] text-fg-muted transition-opacity duration-500",
            !done && "opacity-0"
          )}
        >
          <Check className="size-3.5 flex-none text-ok" strokeWidth={2.5} />
          <span className="truncate">{heroCall.outcome}</span>
        </p>
      </div>
    </div>
  );
}
