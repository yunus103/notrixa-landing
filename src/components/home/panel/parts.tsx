import { cn } from "@/lib/utils";

/** Page header inside the mock sheet: screen name in heavy type and its description. The period sits in the ink strip. */
export function ScreenHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div className="min-w-0">
      <p className="text-[17px] leading-tight font-extrabold tracking-[-0.02em] text-fg [font-stretch:108%] @3xl:text-[20px]">{title}</p>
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
 * A titled block inside the panel sheet. Flat on purpose: the sheet is the only box; each block
 * hangs from a heavy ink rule with a printed (type-stamp) caption, like a section of a shipping form.
 */
export function MockCard({ title, meta, children, className, bodyClassName }: MockCardProps) {
  return (
    <div className={cn("min-w-0", className)}>
      <div className="flex items-center justify-between gap-3 border-b-[1.5px] border-fg pb-2 text-[12.5px]">
        <span className="type-stamp truncate text-[11.5px] text-fg">{title}</span>
        {meta && <span className="shrink-0 text-[11px] text-fg-faint">{meta}</span>}
      </div>
      <div className={cn("pt-3.5", bodyClassName)}>{children}</div>
    </div>
  );
}

const meterTones = {
  accent: "bg-accent",
  ok: "bg-ok",
  warn: "bg-warn",
  bad: "bg-bad",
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

export const toneDot = { ok: "bg-ok", warn: "bg-warn", bad: "bg-bad", accent: "bg-accent", neutral: "bg-fg-faint" };
