import Link from "next/link";
import { cn } from "@/lib/utils";
import type { LinkButton } from "@/types";

const variants = {
  primary: "border-ink bg-signal text-ink hover:bg-[color-mix(in_oklab,var(--signal)_86%,black)]",
  dark: "border-graphite bg-graphite text-paper hover:bg-graphite-2",
  outline: "border-ink bg-transparent text-ink hover:bg-ink hover:text-paper",
};

const sizes = {
  md: "h-12 px-5 text-[15px]",
  sm: "h-10 px-4 text-sm",
};

interface ButtonLinkProps {
  button: LinkButton;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  arrow?: boolean;
  className?: string;
  onClick?: () => void;
}

export function ButtonLink({ button, variant = "primary", size = "md", arrow, className, onClick }: ButtonLinkProps) {
  const external = /^https?:\/\//.test(button.href);
  const classes = cn(
    "inline-flex items-center justify-center gap-2.5 rounded-[3px] border font-medium whitespace-nowrap transition-colors",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
    variants[variant],
    sizes[size],
    className
  );
  const content = (
    <>
      {button.label}
      {arrow && <span aria-hidden className="font-mono">{external ? "↗" : "→"}</span>}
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
    <Link href={button.href} className={classes} onClick={onClick}>
      {content}
    </Link>
  );
}
