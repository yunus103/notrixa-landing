"use client";

import { Store } from "lucide-react";
import { type Stage } from "@/components/site/Station";
import { mockLabels } from "@/content/scenarios";
import { cn } from "@/lib/utils";
import { chipColor } from "./tones";
import type { Scenario, ScenarioEvent, Tone } from "@/types";

// Latest store tag written for these events: either an explicit "Notrixa: ..." tag,
// or a status whose prefixed form is one of the store tags shown in Sanity.
// Stage and tone come from the event, so the tag reads in the same colour as the step that wrote it.
function storeTagFor(events: ScenarioEvent[], storeTags: string[]): { label: string; stage: Stage; tone?: Tone } | undefined {
  for (let i = events.length - 1; i >= 0; i--) {
    const { tag, stage, tone } = events[i];
    if (!tag) continue;
    if (tag.startsWith("Notrixa:")) return { label: tag, stage, tone };
    if (storeTags.includes(`Notrixa: ${tag}`)) return { label: `Notrixa: ${tag}`, stage, tone };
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
        <h3 className="type-h3 max-w-[28ch] text-balance">{title}</h3>
        {text && <p className="mt-3 max-w-[54ch] text-[15px] leading-relaxed text-fg-muted">{text}</p>}
      </div>

      {/* The merchant's order list. The active order's tag is written in as playback reaches the step that sets it. */}
      <div aria-hidden className="overflow-hidden rounded-[2px] border border-line bg-surface-2">
        <div className="flex h-10 items-center gap-2.5 border-b border-line bg-surface-3 px-4 sm:px-5">
          <Store size={15} className="flex-none text-fg-muted" />
          <span className="truncate text-[13px] font-bold text-fg">{mockLabels.store}</span>
          <span className="ml-auto flex-none text-xs text-fg-faint">{mockLabels.writtenByNotrixa}</span>
        </div>

        <div className={cn(rowGrid, "hidden border-b border-line px-4 py-2 text-xs font-semibold text-fg-muted sm:grid sm:px-5")}>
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
                className={cn(rowGrid, "border-b border-line px-4 py-2.5 transition-colors duration-300 sm:px-5", isActive && "bg-accent-soft")}
              >
                <span className={cn("font-mono text-[13px]", isActive ? "font-semibold text-fg" : "text-fg-muted")}>{scenario.orderNo}</span>
                <span className="text-right text-[13px] text-fg-muted tabular-nums sm:text-left">{scenario.orderTotal}</span>
                <span className="hidden text-[13px] text-fg-muted sm:block">{mockLabels.cod}</span>
                <span className="col-span-2 flex min-h-[28px] items-center sm:col-span-1">
                  {tag ? (
                    // Keyed by label: a newly written tag remounts and types itself in; older rows stay still.
                    <span
                      key={tag.label}
                      className={cn("status-chip bg-current/10", chipColor(tag.stage, tag.tone), isActive ? "animate-write" : "opacity-70")}
                    >
                      {tag.label}
                    </span>
                  ) : (
                    <span className="h-6 w-28 rounded-full bg-surface-3" />
                  )}
                </span>
              </li>
            );
          })}
        </ul>

        <div className="grid gap-4 px-4 py-4 sm:px-5">
          <div>
            <p className="text-xs text-fg-faint">
              {mockLabels.note} <span className="font-mono">{scenarios[active].orderNo}</span>
            </p>
            {/* Fixed height: only the latest lines, so the panel never grows during playback. */}
            <ol className="mt-2 h-[6.5rem] space-y-1 overflow-hidden rounded-[2px] border border-line bg-surface-3 px-3 py-2.5 text-xs leading-relaxed">
              {printed.slice(-NOTE_LINES).map((event) => (
                <li key={event._key} className="animate-slide-in truncate">
                  <span className="text-fg-faint tabular-nums">{event.time}</span> <span className="text-fg-muted">{event.text}</span>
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
                    <span
                      className={cn(
                        "status-chip transition-colors duration-300",
                        tag === activeTag?.label ? cn("bg-current/10", chipColor(activeTag.stage, activeTag.tone)) : "text-fg-faint"
                      )}
                    >
                      {tag}
                    </span>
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
