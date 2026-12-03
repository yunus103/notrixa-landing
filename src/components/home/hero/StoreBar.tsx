import { Truck } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatusTag } from "@/components/site/StatusTag";
import { heroOrder, heroStore, type FlowPhase } from "@/content/hero";

function StoreTag({ phase, running }: { phase: FlowPhase; running: boolean }) {
  if (phase === 0) return <StatusTag>{heroStore.tags.new}</StatusTag>;
  if (phase === 1) return <StatusTag dot>{heroStore.tags.calling}</StatusTag>;
  // The write-back: typed in once, at the moment the stamp lands.
  return (
    <StatusTag tone="ok" stamp className={cn(phase === 2 && running && "animate-write")}>
      {heroStore.brandTag}: {heroStore.tags.confirmed}
    </StatusTag>
  );
}

/** The merchant's own store (ink bar): the same order, with the tag Notrixa writes back. */
export function StoreBar({ phase, running, className }: { phase: FlowPhase; running: boolean; className?: string }) {
  return (
    <div className={cn("band-ink rounded-md bg-bg px-4 py-3 text-fg", className)}>
      <p className="text-[12px] text-fg-faint">{heroStore.title}</p>
      <div className="mt-2 flex items-center gap-3 text-[14px]">
        <span className="font-mono font-medium tabular-nums">#{heroOrder.id}</span>
        <span className="min-w-0 flex-1 truncate text-fg-muted">{heroOrder.customer}</span>
        <span
          className={cn(
            "hidden h-6 items-center gap-1 rounded-sm bg-surface-3 px-1.5 text-[12px] font-semibold text-fg transition-opacity duration-300 min-[400px]:flex",
            phase < 4 && "opacity-0"
          )}
        >
          <Truck className="size-3.5" strokeWidth={2.25} />
          {heroStore.shipped}
        </span>
        <StoreTag phase={phase} running={running} />
      </div>
    </div>
  );
}
