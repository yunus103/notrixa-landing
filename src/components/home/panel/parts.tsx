import { cn } from "@/lib/utils";

/** Page header inside the mock window: screen name in heavy type and its description. The period sits in the title strip. */
export function ScreenHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="min-w-0">
      <p className="text-[17px] leading-tight font-extrabold tracking-[-0.02em] text-fg @3xl:text-[20px]">{title}</p>
      {description && <p className="mt-1 max-w-[62ch] text-[12.5px] leading-normal text-fg-muted @3xl:text-[13px]">{description}</p>}
    </div>
  );
}

interface MockCardProps {
  title: string;
  meta?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}

/**
 * A titled block inside the panel window. Flat on purpose: the window is the only box; each block
 * hangs from a thin rule with its caption above.
 */
export function MockCard({ title, meta, children, className, bodyClassName }: MockCardProps) {
  return (
    <div className={cn("min-w-0", className)}>
      <div className="flex items-center justify-between gap-3 border-b border-line-strong pb-2 text-[12.5px]">
        <span className="truncate text-[12.5px] font-bold text-fg">{title}</span>
        {meta && <span className="shrink-0 text-[11px] text-fg-faint">{meta}</span>}
      </div>
      <div className={cn("pt-3.5", bodyClassName)}>{children}</div>
    </div>
  );
}

const meterTones = {
  accent: "bg-accent",
  ok: "bg-stage-1",
  warn: "bg-warn",
  bad: "bg-stage-3",
  muted: "bg-fg-faint",
};

/** Square-ended horizontal bar; `value` is 0–100. */
export function Meter({ value, tone = "accent", className }: { value: number; tone?: keyof typeof meterTones; className?: string }) {
  return (
    <span aria-hidden className={cn("block h-2 overflow-hidden bg-surface-4", className)}>
      <span className={cn("block h-full", meterTones[tone])} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
    </span>
  );
}

// Flat tables: first/last cells sit flush with the block edges.
export const thClass = "px-3 py-2 text-left text-[11px] font-semibold whitespace-nowrap text-fg-muted first:pl-0 last:pr-0";
export const tdClass = "px-3 py-2.5 align-middle whitespace-nowrap first:pl-0 last:pr-0";

export const toneDot = { ok: "bg-stage-1", warn: "bg-warn", bad: "bg-stage-3", accent: "bg-accent", neutral: "bg-fg-faint", transit: "bg-stage-2" };

// Outcomes as outlined chips, coloured by the line they belong to: confirmed stage-1, in transit stage-2, failed/returned stage-3.
const tagTones = { ok: "text-stage-1", transit: "text-stage-2", bad: "text-stage-3", warn: "text-warn", accent: "text-fg", neutral: "text-fg-muted" };

export function PanelTag({ children, tone = "neutral", className }: { children: React.ReactNode; tone?: keyof typeof tagTones; className?: string }) {
  return <span className={cn("status-chip text-[11.5px] leading-none font-semibold whitespace-nowrap", tagTones[tone], className)}>{children}</span>;
}
