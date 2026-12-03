import { cn } from "@/lib/utils";

// Small "N" badge marking what Notrixa writes, as opposed to the store's own fields.
export function NotrixaMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-3.5 flex-none place-items-center rounded-[4px] bg-accent font-mono text-[9px] leading-none font-bold text-on-accent",
        className
      )}
    >
      N
    </span>
  );
}
