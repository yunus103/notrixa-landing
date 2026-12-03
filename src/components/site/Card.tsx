import { cn } from "@/lib/utils";

interface CardProps {
  children: React.ReactNode;
  as?: "div" | "article" | "li";
  /** Adds a hover state for cards that are links or clickable. */
  interactive?: boolean;
  className?: string;
}

/**
 * Bordered surface for product UI only (order lists, panels, mocks) and clickable items such as blog cards.
 * Plain text sections (features, values, FAQ intros) sit directly on the section background, not in a Card.
 */
export function Card({ children, as: Tag = "div", interactive, className }: CardProps) {
  return (
    <Tag
      className={cn(
        "rounded-lg border border-line bg-surface-2",
        interactive && "transition-colors duration-150 hover:border-line-strong",
        className
      )}
    >
      {children}
    </Tag>
  );
}
