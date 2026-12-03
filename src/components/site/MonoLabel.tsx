import { cn } from "@/lib/utils";

interface MonoLabelProps {
  children: React.ReactNode;
  /** Boxed: small bordered badge (e.g. "Yakında"). Plain: faint caption (e.g. sample-data note). */
  variant?: "boxed" | "plain";
  /** Monospace only for data (ids, times, codes). Labels stay in the sans. */
  mono?: boolean;
  className?: string;
}

export function MonoLabel({ children, variant = "boxed", mono, className }: MonoLabelProps) {
  return (
    <span
      className={cn(
        mono && "font-mono",
        variant === "boxed"
          ? "inline-flex items-center rounded-sm border border-line-strong px-1.5 py-0.5 text-[11px] leading-none font-medium text-fg-muted"
          : "text-xs text-fg-faint",
        className
      )}
    >
      {children}
    </span>
  );
}
