import { cn } from "@/lib/utils";

interface MonoLabelProps {
  children: React.ReactNode;
  /** Boxed: small bordered badge (e.g. "YAKINDA"). Plain: faint mono caption (e.g. sample-data note). */
  variant?: "boxed" | "plain";
  className?: string;
}

export function MonoLabel({ children, variant = "boxed", className }: MonoLabelProps) {
  return (
    <span
      className={cn(
        "font-mono text-fg-faint",
        variant === "boxed" ? "inline-flex items-center rounded-[5px] border border-line-strong px-1.5 py-0.5 text-[10px] leading-none tracking-[0.04em] uppercase" : "text-[11px]",
        className
      )}
    >
      {children}
    </span>
  );
}
