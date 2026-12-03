import { MessageCircle, Truck } from "lucide-react";
import { cn } from "@/lib/utils";
import { StatusTag } from "@/components/site/StatusTag";
import { heroOrder, heroStore, storeRows, type FlowPhase } from "@/content/hero";

// Row layout follows the card's own width: order + tag, then customer, then amount.
const rowGrid =
  "grid h-9 flex-none grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-line px-3 text-[12.5px] @sm:grid-cols-[64px_minmax(0,1fr)_auto] @lg:grid-cols-[64px_minmax(0,1fr)_76px_auto]";

/** The write-back tag Notrixa puts on the order in the merchant's store. */
export function NotrixaTag({ label, live }: { label: string; live?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full py-[3px] pr-2 pl-[3px] font-mono text-[11px] leading-none font-medium whitespace-nowrap text-[#9db8ff]",
        live ? "bg-accent-soft ring-1 ring-[color-mix(in_oklab,var(--accent)_55%,transparent)]" : "bg-accent-soft/60"
      )}
    >
      <span aria-hidden className="grid size-[15px] place-items-center rounded-[4px] bg-accent font-sans text-[9.5px] font-bold text-on-accent">
        N
      </span>
      {heroStore.brandTag}: {label}
    </span>
  );
}

function FocalTag({ phase }: { phase: FlowPhase }) {
  if (phase === 0) return <StatusTag tone="neutral">{heroStore.tags.new}</StatusTag>;
  if (phase === 1)
    return (
      <StatusTag tone="neutral" dot>
        {heroStore.tags.calling}
      </StatusTag>
    );
  return <NotrixaTag label={heroStore.tags.confirmed} live />;
}

// Hidden in the narrowest layout so the order number and city keep their room.
const chip = "hidden @sm:grid size-5 place-items-center rounded-md transition-opacity duration-500";

interface StoreOrdersProps {
  phase: FlowPhase;
  cycle: number;
  className?: string;
}

export function StoreOrders({ phase, cycle, className }: StoreOrdersProps) {
  return (
    <div className={cn("@container flex flex-col overflow-hidden rounded-xl border border-line bg-surface-2", className)}>
      <div className="flex h-[34px] flex-none items-center justify-between border-b border-line px-3 text-[12.5px]">
        <span>{heroStore.title}</span>
        <span className="font-mono text-[11px] text-fg-faint">{heroStore.caption}</span>
      </div>
      <div className={cn(rowGrid, "h-7 font-mono text-[10.5px] text-fg-faint")}>
        <span>{heroStore.columns.order}</span>
        <span className="hidden @sm:block">{heroStore.columns.customer}</span>
        <span className="hidden @lg:block">{heroStore.columns.amount}</span>
        <span className="text-right">{heroStore.columns.tag}</span>
      </div>

      <div className="mask-fade-b relative min-h-0 flex-1 overflow-hidden">
        {/* Remounts each loop so the order slides in again; cycle 0 is the server frame. */}
        <div
          key={cycle}
          className={cn(
            rowGrid,
            "transition-colors duration-700",
            cycle > 0 && "animate-slide-in",
            phase < 2 ? "bg-surface-3/70" : phase === 2 ? "bg-accent-soft" : "bg-accent-soft/40"
          )}
        >
          <span className="truncate font-mono font-medium tabular-nums">
            #{heroOrder.id}
            <span className="ml-1.5 font-sans text-[11px] font-normal text-fg-muted @sm:hidden">{heroOrder.city}</span>
          </span>
          <span className="hidden truncate @sm:block">
            {heroOrder.customer} <span className="text-[11px] text-fg-muted">{heroOrder.city}</span>
          </span>
          <span className="hidden font-mono text-[11.5px] text-fg-muted tabular-nums @lg:block">{heroOrder.amount}</span>
          <span className="flex items-center justify-end gap-1.5">
            <span className={cn(chip, "bg-[#1fa855]/20 text-[#3ddc84]", phase < 3 && "opacity-0")}>
              <MessageCircle className="size-3" strokeWidth={2.25} />
            </span>
            <span className={cn(chip, "bg-[color-mix(in_oklab,var(--ok)_16%,transparent)] text-ok", phase < 4 && "opacity-0")}>
              <Truck className="size-3" strokeWidth={2.25} />
            </span>
            <FocalTag phase={phase} />
          </span>
        </div>

        {storeRows.map((row) => (
          <div key={row.id} className={cn(rowGrid, "text-fg-muted")}>
            <span className="truncate font-mono tabular-nums">
              #{row.id}
              <span className="ml-1.5 font-sans text-[11px] text-fg-faint @sm:hidden">{row.city}</span>
            </span>
            <span className="hidden truncate @sm:block">
              {row.customer} <span className="text-[11px] text-fg-faint">{row.city}</span>
            </span>
            <span className="hidden font-mono text-[11.5px] tabular-nums @lg:block">{row.amount}</span>
            <span className="flex justify-end">
              {row.tone === "accent" ? <NotrixaTag label={row.tag} /> : <StatusTag tone={row.tone}>{row.tag}</StatusTag>}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
