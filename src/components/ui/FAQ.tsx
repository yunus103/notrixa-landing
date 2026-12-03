"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Plus } from "lucide-react";
import { JsonLd, faqPageJsonLd } from "@/components/seo/JsonLd";
import { cn } from "@/lib/utils";

type FAQItem = {
  _key?: string;
  question: string;
  answer: string;
};

// Roving focus between question buttons (WAI-ARIA accordion pattern).
function handleTriggerKeys(event: KeyboardEvent<HTMLDivElement>) {
  const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
  if (!keys.includes(event.key)) return;
  // Questions still folded behind "show all" are inert and skipped.
  const triggers = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("[data-faq-trigger]")).filter((t) => !t.closest("[inert]"));
  const current = triggers.indexOf(document.activeElement as HTMLButtonElement);
  if (current === -1) return;
  event.preventDefault();
  const last = triggers.length - 1;
  const next =
    event.key === "Home" ? 0 : event.key === "End" ? last : event.key === "ArrowDown" ? (current + 1) % triggers.length : (current - 1 + triggers.length) % triggers.length;
  triggers[next].focus();
}

const ease = [0.2, 0.7, 0.2, 1] as const;

interface FAQProps {
  items: FAQItem[];
  className?: string;
  /** With a label, only the first `initialCount` questions show until the visitor reveals the rest. */
  showAllLabel?: string;
  initialCount?: number;
}

export function FAQ({ items, className, showAllLabel, initialCount = 6 }: FAQProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const [expanded, setExpanded] = useState(false);
  const baseId = useId();
  const reduceMotion = useReducedMotion();
  const foldedRef = useRef<HTMLDivElement>(null);

  // The reveal button unmounts on click; hand focus to the first revealed question
  // (after the re-render that lifts `inert`) instead of letting it fall to <body>.
  useEffect(() => {
    if (expanded) foldedRef.current?.querySelector<HTMLButtonElement>("[data-faq-trigger]")?.focus();
  }, [expanded]);

  if (!items || items.length === 0) return null;

  const foldable = Boolean(showAllLabel) && items.length > initialCount + 1;
  const visible = foldable ? items.slice(0, initialCount) : items;
  const folded = foldable ? items.slice(initialCount) : [];
  const duration = reduceMotion ? 0 : 0.3;

  const renderItem = (item: FAQItem, index: number) => {
    const open = activeIndex === index;
    const triggerId = `${baseId}-q${index}`;
    const panelId = `${baseId}-a${index}`;

    return (
      <div key={item._key ?? index} className="border-b border-line">
        <h3>
          <button
            type="button"
            id={triggerId}
            data-faq-trigger
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setActiveIndex(open ? null : index)}
            className="group flex min-h-16 w-full cursor-pointer items-center justify-between gap-6 rounded-lg py-5 text-left focus-visible:outline-offset-2"
          >
            <span
              className={cn(
                "text-[16px] leading-snug font-medium tracking-[-0.01em] transition-colors sm:text-[18px]",
                open ? "text-fg" : "text-fg/85 group-hover:text-fg"
              )}
            >
              {item.question}
            </span>
            <span
              aria-hidden
              className={cn(
                "grid size-8 shrink-0 place-items-center rounded-full border transition-[background-color,border-color,color,transform] duration-300",
                open
                  ? "rotate-45 border-accent/50 bg-accent-soft text-[#9db6ff]"
                  : "border-line-strong text-fg-muted group-hover:border-white/25 group-hover:bg-white/[0.04] group-hover:text-fg"
              )}
            >
              <Plus className="size-4" strokeWidth={2} />
            </span>
          </button>
        </h3>

        {/* Answers stay in the DOM for crawlers; only height animates. `inert` keeps closed answers out of tab order and the a11y tree. */}
        <motion.div
          id={panelId}
          role="region"
          aria-labelledby={triggerId}
          inert={!open}
          initial={false}
          animate={{ height: open ? "auto" : 0 }}
          transition={{ duration, ease }}
          className="overflow-hidden"
        >
          <p className="max-w-[64ch] pr-12 pb-6 text-[15px] leading-relaxed whitespace-pre-line text-fg-muted sm:text-base">{item.answer}</p>
        </motion.div>
      </div>
    );
  };

  return (
    <>
      {/* Always built from every item, folded or not. */}
      <JsonLd data={faqPageJsonLd(items)} />

      <div className={className}>
        <div className="border-t border-line" onKeyDown={handleTriggerKeys}>
          {visible.map((item, i) => renderItem(item, i))}

          {folded.length > 0 && (
            // Folded questions are rendered (height 0, inert) rather than unmounted, so crawlers still see them.
            <motion.div ref={foldedRef} id={`${baseId}-more`} inert={!expanded} initial={false} animate={{ height: expanded ? "auto" : 0 }} transition={{ duration, ease }} className="overflow-hidden">
              {folded.map((item, i) => renderItem(item, initialCount + i))}
            </motion.div>
          )}
        </div>

        {folded.length > 0 && !expanded && (
          <button
            type="button"
            aria-expanded={false}
            aria-controls={`${baseId}-more`}
            onClick={() => setExpanded(true)}
            className="mt-5 inline-flex h-11 cursor-pointer items-center gap-2.5 rounded-full border border-line-strong px-5 text-[15px] font-medium text-fg transition-colors hover:border-white/25 hover:bg-white/[0.04]"
          >
            {showAllLabel}
            <span className="font-mono text-[12px] text-fg-faint">+{folded.length}</span>
          </button>
        )}
      </div>
    </>
  );
}
