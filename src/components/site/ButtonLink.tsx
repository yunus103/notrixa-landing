import Link from "next/link";
import { cn } from "@/lib/utils";
import type { LinkButton } from "@/types";

const variants = {
  primary: "border-transparent bg-accent text-on-accent shadow-glow hover:bg-[color-mix(in_oklab,var(--accent)_88%,white)]",
  secondary: "border-line-strong bg-surface-2/60 text-fg hover:border-white/20 hover:bg-surface-3",
  ghost: "border-transparent text-fg-muted hover:bg-white/5 hover:text-fg",
};

const sizes = {
  sm: "h-[38px] gap-2 rounded-[9px] px-3.5 text-sm",
  md: "h-11 gap-2.5 rounded-[10px] px-[18px] text-[15px]",
  lg: "h-[52px] gap-2.5 rounded-xl px-6 text-base",
};

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

/** Shared look for link-buttons and real <button>s outside shadcn's Button. */
export function buttonStyles({ variant = "primary", size = "md" }: { variant?: ButtonVariant; size?: ButtonSize } = {}) {
  return cn(
    "inline-flex items-center justify-center border font-medium whitespace-nowrap",
    "transition-[transform,background-color,border-color,color] duration-200 hover:-translate-y-px active:translate-y-0",
    "disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size]
  );
}

interface ButtonLinkProps {
  button: LinkButton;
  variant?: ButtonVariant;
  size?: ButtonSize;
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
    current && "border-[color-mix(in_oklab,var(--accent)_45%,transparent)] bg-accent-soft text-fg shadow-none hover:translate-y-0 hover:bg-accent-soft",
    className
  );
  const content = (
    <>
      {button.label}
      {arrow && (
        <span aria-hidden className="font-mono text-[0.93em]">
          {external ? "↗" : "→"}
        </span>
      )}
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
