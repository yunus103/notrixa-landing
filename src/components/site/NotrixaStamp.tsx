import { cn } from "@/lib/utils";

interface NotrixaStampProps {
  /** Rendered size in px (square). 16–18 inside tags, 28 in the wordmark. */
  size?: number;
  className?: string;
}

/**
 * The logo tile (ink square, flat N, one green station on the line) drawn in SVG. Used as the wordmark fallback and
 * as the "Notrixa wrote this" mark at the start of a write-back tag (see StatusTag `stamp`).
 */
export function NotrixaStamp({ size = 18, className }: NotrixaStampProps) {
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 32 32" className={cn("shrink-0", className)}>
      <rect width="32" height="32" rx="3" fill="var(--ink)" />
      <path d="M9 24V8h3l8 11V8h3v16h-3L12 13v11z" fill="var(--paper)" />
      <circle cx="25" cy="25" r="4" fill="var(--paper)" stroke="var(--stage-1)" strokeWidth="2.5" />
    </svg>
  );
}
