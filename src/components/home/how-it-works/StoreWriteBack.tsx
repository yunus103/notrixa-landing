"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Store } from "lucide-react";
import { NotrixaStamp } from "@/components/site/NotrixaStamp";
import { StatusTag } from "@/components/site/StatusTag";
import { mockLabels } from "@/content/scenarios";
import { cn } from "@/lib/utils";
import type { Scenario, ScenarioEvent } from "@/types";

// Latest store tag written for these events: either an explicit "Notrixa: ..." tag,
// or a status whose prefixed form is one of the store tags shown in Sanity.
// The tone comes from the event, so a cancellation stamp reads red and a confirmation green.
function storeTagFor(events: ScenarioEvent[], storeTags: string[]) {
  for (let i = events.length - 1; i >= 0; i--) {
    const { tag, tone = "neutral" } = events[i];
    if (!tag) continue;
    if (tag.startsWith("Notrixa:")) return { label: tag, tone };
    if (storeTags.includes(`Notrixa: ${tag}`)) return { label: `Notrixa: ${tag}`, tone };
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

const NOTE_LINES = 4;
const rowGrid = "grid grid-cols-2 items-center gap-x-4 gap-y-2 sm:grid-cols-[minmax(0,0.7fr)_minmax(0,0.8fr)_minmax(0,0.8fr)_minmax(0,1.6fr)]";

export function StoreWriteBack({ title, text, storeTags, scenarios, active, step }: StoreWriteBackProps) {
  const printed = (scenarios[active].events ?? []).slice(0, step);
  const activeTag = storeTagFor(printed, storeTags);

  return (
    <div className="mt-[clamp(40px,5vw,72px)] grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:items-center lg:gap-12">
      <div>
        <h3 className="max-w-[28ch] text-xl leading-snug font-semibold tracking-[-0.015em] text-balance">{title}</h3>
        {text && <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-fg-muted">{text}</p>}
      </div>

      <div aria-hidden className="overflow-hidden rounded-lg border border-line bg-surface-2 shadow-window">
        <div className="flex items-center gap-2.5 border-b border-line px-4 py-3 sm:px-5">
          <Store size={15} className="text-fg-muted" />
          <span className="text-sm font-medium">{mockLabels.store}</span>
          <span className="ml-auto flex items-center gap-1.5 text-xs text-fg-muted">
            <NotrixaStamp size={16} />
            {mockLabels.writtenByNotrixa}
          </span>
        </div>

        <div className={cn(rowGrid, "hidden border-b border-line px-4 py-2 text-xs text-fg-faint sm:grid sm:px-5")}>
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
                className={cn(rowGrid, "border-b border-line px-4 py-2.5 transition-colors duration-300 sm:px-5", isActive && "bg-surface-3/60")}
              >
                <span className="font-mono text-[13px] text-fg-muted">{scenario.orderNo}</span>
                <span className="text-right font-mono text-[13px] text-fg-muted tabular-nums sm:text-left">{scenario.orderTotal}</span>
                <span className="hidden text-[13px] text-fg-muted sm:block">{mockLabels.cod}</span>
                <span className="col-span-2 flex min-h-[24px] items-center sm:col-span-1">
                  <AnimatePresence mode="wait" initial={false}>
                    {tag ? (
                      <motion.span
                        key={tag.label}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="inline-flex"
                      >
                        <StatusTag tone={tag.tone} stamp className={cn(!isActive && "opacity-70")}>
                          {tag.label}
                        </StatusTag>
                      </motion.span>
                    ) : (
                      <motion.span key="empty" exit={{ opacity: 0 }} className="h-6 w-28 rounded-sm bg-surface-3" />
                    )}
                  </AnimatePresence>
                </span>
              </li>
            );
          })}
        </ul>

        <div className="grid gap-4 px-4 py-4 sm:px-5">
          <div>
            <p className="flex items-center gap-1.5 text-xs text-fg-faint">
              <NotrixaStamp size={14} />
              {mockLabels.note} <span className="font-mono">{scenarios[active].orderNo}</span>
            </p>
            {/* Fixed height: only the latest lines, so the panel never grows during playback. */}
            <ol className="mt-2 h-[6.5rem] space-y-1 overflow-hidden rounded-md border border-line bg-bg px-3 py-2.5 text-xs leading-relaxed">
              {printed.slice(-NOTE_LINES).map((event) => (
                <li key={event._key} className="animate-slide-in truncate">
                  <span className="font-mono text-fg-faint tabular-nums">{event.time}</span> <span className="text-fg-muted">{event.text}</span>
                </li>
              ))}
            </ol>
          </div>
          {storeTags.length > 0 && (
            <div>
              <p className="text-xs text-fg-faint">{mockLabels.tags}</p>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {storeTags.map((tag) => (
                  <li key={tag}>
                    <StatusTag tone={tag === activeTag?.label ? "accent" : "neutral"} className="h-[22px] text-xs transition-colors duration-300">
                      {tag}
                    </StatusTag>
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
