"use client";

import { useId, useState, type KeyboardEvent } from "react";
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
  const triggers = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>("[data-faq-trigger]"));
  const current = triggers.indexOf(document.activeElement as HTMLButtonElement);
  if (current === -1) return;
  event.preventDefault();
  const last = triggers.length - 1;
  const next =
    event.key === "Home" ? 0 : event.key === "End" ? last : event.key === "ArrowDown" ? (current + 1) % triggers.length : (current - 1 + triggers.length) % triggers.length;
  triggers[next].focus();
}

export function FAQ({ items, className }: { items: FAQItem[]; className?: string }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const baseId = useId();
  const reduceMotion = useReducedMotion();

  if (!items || items.length === 0) return null;

  return (
    <>
      <JsonLd data={faqPageJsonLd(items)} />

      <div className={cn("border-t border-line", className)} onKeyDown={handleTriggerKeys}>
        {items.map((item, index) => {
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
                  className="group flex min-h-16 w-full items-center justify-between gap-6 rounded-lg py-5 text-left focus-visible:outline-offset-2"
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
                      open ? "rotate-45 border-accent/50 bg-accent-soft text-[#9db6ff]" : "border-line-strong text-fg-muted group-hover:border-white/25 group-hover:text-fg"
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
                transition={{ duration: reduceMotion ? 0 : 0.3, ease: [0.2, 0.7, 0.2, 1] }}
                className="overflow-hidden"
              >
                <p className="max-w-[64ch] pr-12 pb-6 text-[15px] leading-relaxed whitespace-pre-line text-fg-muted sm:text-base">{item.answer}</p>
              </motion.div>
            </div>
          );
        })}
      </div>
    </>
  );
}
