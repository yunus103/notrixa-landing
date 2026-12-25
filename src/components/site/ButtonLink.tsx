import Link from "next/link";
import { cn } from "@/lib/utils";
import type { LinkButton } from "@/types";

// Solid colour blocks, no shadow. Primary follows the band (ink on paper/white, paper on ink);
// secondary is a 2px outline in the text colour that fills on hover.
const variants = {
  primary: "border-transparent bg-accent text-on-accent hover:bg-accent-hover",
  secondary: "border-fg bg-transparent text-fg hover:bg-fg hover:text-bg",
  ghost: "border-transparent text-fg-muted hover:bg-surface-3 hover:text-fg",
};

const sizes = {
  sm: "h-9 gap-2 px-3.5 text-sm",
  md: "h-11 gap-2 px-5 text-[15px]",
  lg: "h-[52px] gap-2.5 px-6 text-[16.5px]",
};

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

/** Shared look for link-buttons and real <button>s outside shadcn's Button. */
export function buttonStyles({ variant = "primary", size = "md" }: { variant?: ButtonVariant; size?: ButtonSize } = {}) {
  return cn(
    "inline-flex items-center justify-center rounded-md border-2 font-semibold whitespace-nowrap",
    "transition-[background-color,color,transform] duration-150 active:translate-y-px",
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
    <Link prefetch={false} href={button.href} className={classes} onClick={onClick} aria-current={current ? "page" : undefined}>
      {content}
    </Link>
  );
}
