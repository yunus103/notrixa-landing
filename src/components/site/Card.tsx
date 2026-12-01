import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  as?: "div" | "article" | "li";
  /** Adds a hover state for cards that are links or clickable. */
  interactive?: boolean;
  className?: string;
}

export function Card({ children, as: Tag = "div", interactive, className }: CardProps) {
  return (
    <Tag
      className={cn(
        "rounded-2xl border border-line bg-surface-2",
        interactive && "transition-colors duration-200 hover:border-line-strong hover:bg-surface-3",
        className
      )}
    >
      {children}
    </Tag>
  );
}
