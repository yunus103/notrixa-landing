import { cn } from "@/lib/utils";

export type Stage = 1 | 2 | 3;

// Literal class names so Tailwind can see them.
export const stageText: Record<Stage, string> = { 1: "text-stage-1", 2: "text-stage-2", 3: "text-stage-3" };
export const stageBg: Record<Stage, string> = { 1: "bg-stage-1", 2: "bg-stage-2", 3: "bg-stage-3" };
export const stageSoftBg: Record<Stage, string> = { 1: "bg-stage-1-soft", 2: "bg-stage-2-soft", 3: "bg-stage-3-soft" };
export const stageBorder: Record<Stage, string> = { 1: "border-stage-1", 2: "border-stage-2", 3: "border-stage-3" };

const sizes = { sm: "size-3.5", md: "size-5", lg: "size-8" };
const rings = { sm: "ring-[3px]", md: "ring-4", lg: "ring-[6px]" };

interface StationProps {
  /** Line colour; omit for an ink (neutral) station. */
  stage?: Stage;
  /**
   * stop: ring on the band colour (a plain station).
   * call: filled disc, where the Notrixa team phones the customer. The most important marker of the language.
   * terminal: heavier ring, end of a route (delivered / returned).
   */
  kind?: "stop" | "call" | "terminal";
  size?: keyof typeof sizes;
  /** Fills a stop once the route has reached it. */
  reached?: boolean;
  className?: string;
}

/** A station disc of the "Hat" line language. Inset ring so the disc never shifts the layout. */
export function Station({ stage, kind = "stop", size = "md", reached = false, className }: StationProps) {
  const filled = kind === "call" || reached;
  return (
    <span
      aria-hidden
      className={cn(
        "inline-block flex-none rounded-full ring-current ring-inset transition-colors",
        stage ? stageText[stage] : "text-fg",
        sizes[size],
        kind === "terminal" ? "ring-[7px]" : rings[size],
        filled ? "bg-current" : "bg-bg",
        className,
      )}
    />
  );
}
