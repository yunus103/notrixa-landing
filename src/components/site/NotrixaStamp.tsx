import { useId } from "react";
import { cn } from "@/lib/utils";

interface NotrixaStampProps {
  /** Rendered size in px (square). 16–18 inside tags, 28 in the wordmark. */
  size?: number;
  className?: string;
}

/**
 * The logo tile (black square, silver N, blue stroke) drawn in SVG. Used as the wordmark fallback and
 * as the "Notrixa wrote this" stamp at the start of a write-back tag (see StatusTag `stamp`).
 */
export function NotrixaStamp({ size = 18, className }: NotrixaStampProps) {
  // useId output contains characters (":", "«") that break url(#id) references.
  const gradientId = `nx-silver-${useId().replace(/[^\w-]/g, "")}`;
  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 32 32" className={cn("shrink-0", className)}>
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f5f7" />
          <stop offset="1" stopColor="#9aa1ab" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="6" fill="#000" />
      <path d="M9 24V8h3l8 11V8h3v16h-3L12 13v11z" fill={`url(#${gradientId})`} />
      <path d="M8 26 L24 6" stroke="#3d6dff" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
