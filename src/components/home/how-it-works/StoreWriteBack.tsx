"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Store } from "lucide-react";
import { mockLabels } from "@/content/scenarios";
import { cn } from "@/lib/utils";
import type { Scenario, ScenarioEvent } from "@/types";

// Latest store tag written for these events: either an explicit "Notrixa: ..." tag,
// or a status whose prefixed form is one of the store tags shown in Sanity.
export function storeTagFor(events: ScenarioEvent[], storeTags: string[]) {
  for (let i = events.length - 1; i >= 0; i--) {
    const tag = events[i].tag;
    if (!tag) continue;
    if (tag.startsWith("Notrixa:")) return tag;
    if (storeTags.includes(`Notrixa: ${tag}`)) return `Notrixa: ${tag}`;
  }
  return undefined;
}

interface StoreWriteBackProps {
  title: string;
  text?: string;
  storeTags: string[];
  scenarios: Scenario[];
  active: number;
  step: number;
}

const rowGrid = "grid grid-cols-2 items-center gap-x-4 gap-y-2 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,0.9fr)_minmax(0,0.9fr)_minmax(0,1.5fr)]";

export function StoreWriteBack({ title, text, storeTags, scenarios, active, step }: StoreWriteBackProps) {
  const printed = (scenarios[active].events ?? []).slice(0, step);
  const activeTag = storeTagFor(printed, storeTags);

  return (
    <div className="mt-[clamp(56px,7vw,96px)] grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
      <div>
        <h3 className="max-w-[22ch] text-[clamp(24px,2.6vw,32px)] leading-[1.12] font-semibold tracking-[-0.025em] text-balance">{title}</h3>
        {text && <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-fg-muted sm:text-base">{text}</p>}
      </div>

      <div aria-hidden className="overflow-hidden rounded-2xl border border-line bg-surface-1 shadow-float">
        <div className="flex items-center gap-2.5 border-b border-line px-4 py-3.5 sm:px-5">
          <Store size={15} className="text-fg-muted" />
          <span className="text-sm font-medium">{mockLabels.store}</span>
        </div>

        <div className={cn(rowGrid, "hidden border-b border-line px-4 py-2.5 text-xs text-fg-faint sm:grid sm:px-5")}>
          <span>{mockLabels.order}</span>
          <span>{mockLabels.total}</span>
          <span>{mockLabels.payment}</span>
          <span>{mockLabels.tag}</span>
        </div>

        <ul>
          {scenarios.map((scenario, i) => {
            const isActive = i === active;
            const tag = isActive ? activeTag : storeTagFor(scenario.events ?? [], storeTags);
            return (
              <li
                key={scenario._key}
                className={cn(rowGrid, "relative border-b border-line px-4 py-3.5 transition-colors duration-300 sm:px-5", isActive && "bg-surface-2")}
              >
                <span className={cn("absolute inset-y-0 left-0 w-0.5 bg-accent transition-opacity", isActive ? "opacity-100" : "opacity-0")} />
                <span className="font-mono text-[13px] font-medium text-fg">{scenario.orderNo}</span>
                <span className="text-right font-mono text-[13px] text-fg-muted sm:text-left">{scenario.orderTotal}</span>
                <span className="hidden text-[13px] text-fg-muted sm:block">{mockLabels.cod}</span>
                <span className="col-span-2 flex min-h-[26px] items-center sm:col-span-1">
                  <AnimatePresence mode="wait" initial={false}>
                    {tag ? (
                      <motion.span
                        key={tag}
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.92 }}
                        transition={{ duration: 0.2 }}
                        className={cn(
                          "rounded-md border px-2 py-1 font-mono text-xs leading-none whitespace-nowrap",
                          isActive ? "border-accent/50 bg-accent-soft text-[#a9c0ff]" : "border-line-strong bg-surface-3 text-fg-muted"
                        )}
                      >
                        {tag}
                      </motion.span>
                    ) : (
                      <motion.span key="empty" exit={{ opacity: 0 }} className="h-[22px] w-28 rounded-md bg-surface-3" />
                    )}
                  </AnimatePresence>
                </span>
              </li>
            );
          })}
        </ul>

        <div className="grid gap-5 px-4 py-5 sm:px-5">
          <div>
            <p className="text-xs text-fg-faint">
              {mockLabels.note} <span className="font-mono">{scenarios[active].orderNo}</span>
            </p>
            <ol className="mt-2 min-h-[8.5rem] space-y-1 rounded-lg border border-dashed border-line-strong bg-bg/60 px-3 py-2.5 font-mono text-xs leading-relaxed">
              {printed.map((event) => (
                <li key={event._key} className="animate-slide-in">
                  <span className="text-fg-faint">{event.time}</span> <span className="text-fg-muted">{event.text}</span>
                </li>
              ))}
            </ol>
          </div>
          {storeTags.length > 0 && (
            <div>
              <p className="text-xs text-fg-faint">{mockLabels.tags}</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {storeTags.map((tag) => (
                  <li
                    key={tag}
                    className={cn(
                      "rounded-md border px-2 py-1 font-mono text-xs leading-none transition-colors duration-300",
                      tag === activeTag ? "border-accent/50 bg-accent-soft text-[#a9c0ff]" : "border-line text-fg-faint"
                    )}
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
