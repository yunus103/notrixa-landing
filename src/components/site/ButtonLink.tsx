import Link from "next/link";
import { cn } from "@/lib/utils";
import type { LinkButton } from "@/types";

// Flat fills, no shadow, no lift: hover only shifts the background.
const variants = {
  primary: "border-transparent bg-accent text-on-accent hover:bg-accent-hover",
  secondary: "border-line-strong bg-transparent text-fg hover:bg-surface-3",
  ghost: "border-transparent text-fg-muted hover:bg-surface-3 hover:text-fg",
};

const sizes = {
  sm: "h-9 gap-2 px-3.5 text-sm",
  md: "h-11 gap-2 px-[18px] text-[15px]",
  lg: "h-12 gap-2.5 px-5 text-base",
};

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

/** Shared look for link-buttons and real <button>s outside shadcn's Button. */
export function buttonStyles({ variant = "primary", size = "md" }: { variant?: ButtonVariant; size?: ButtonSize } = {}) {
  return cn(
    "inline-flex items-center justify-center rounded-md border font-medium whitespace-nowrap",
    "transition-colors duration-150",
    "disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size]
  );
}

interface ButtonLinkProps {
  button: LinkButton;
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Only honoured on large primary buttons; ignored elsewhere so a page never stacks arrows. */
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
  /** Marks the link as the current page (aria-current) with a quieter look. */
  current?: boolean;
}

export function ButtonLink({ button, variant = "primary", size = "md", arrow, className, onClick, current }: ButtonLinkProps) {
  const external = /^https?:\/\//.test(button.href);
  const classes = cn(
    buttonStyles({ variant, size }),
    current && "border-line-strong bg-surface-3 text-fg hover:bg-surface-3",
    className
  );
  const showArrow = arrow && variant === "primary" && size === "lg";
  const content = (
    <>
      {button.label}
      {showArrow && <span aria-hidden>{external ? "↗" : "→"}</span>}
    </>
  );

  if (external) {
    return (
      <a href={button.href} target="_blank" rel="noopener noreferrer" className={classes} onClick={onClick}>
        {content}
      </a>
    );
  }
  return (
    <Link href={button.href} className={classes} onClick={onClick} aria-current={current ? "page" : undefined}>
      {content}
    </Link>
  );
}
