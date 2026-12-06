"use client";

import { useEffect, useRef, useState } from "react";
import { Station, type Stage } from "@/components/site/Station";
import { mockLabels } from "@/content/scenarios";
import { cn } from "@/lib/utils";
import type { ScenarioEvent } from "@/types";

// Literal class names so Tailwind can see them.
const stroke: Record<Stage, string> = { 1: "stroke-stage-1", 2: "stroke-stage-2", 3: "stroke-stage-3" };
const fill: Record<Stage, string> = { 1: "fill-stage-1", 2: "fill-stage-2", 3: "fill-stage-3" };

const PAD = 16;
const LABELS_FROM = 640;
const BRANCH_DROP = 48;

interface OrderRouteProps {
  events: ScenarioEvent[];
  /** Number of events revealed so far. */
  step: number;
  calls: Set<string>;
  scenarioKey: string;
}

// One order's route drawn as a metro line. Stage 3 (failed delivery, rescue) runs on a lower carmine branch,
// like the hero map. Passed segments draw in as playback reaches them; the rest of the route stays faint.
// Decorative: the history log below carries the same steps as text.
export function OrderRoute({ events, step, calls, scenarioKey }: OrderRouteProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const labels = width >= LABELS_FROM;
  const branched = events.some((event) => event.stage === 3);
  const mainY = labels ? 40 : 18;
  const branchY = mainY + BRANCH_DROP;
  const height = branched ? branchY + (labels ? 34 : 18) : mainY + 18;
  const last = events.length - 1;
  const x = (i: number) => (last > 0 ? PAD + (i * (width - 2 * PAD)) / last : width / 2);
  const y = (i: number) => (events[i].stage === 3 ? branchY : mainY);

  const segment = (i: number) => {
    const [x0, y0, x1, y1] = [x(i - 1), y(i - 1), x(i), y(i)];
    if (y0 === y1) return `M${x0} ${y0} H${x1}`;
    const mid = (x0 + x1) / 2;
    return `M${x0} ${y0} C${mid} ${y0} ${mid} ${y1} ${x1} ${y1}`;
  };

  return (
    <div>
      <div ref={ref} style={{ height }}>
        {width > 0 && (
          <svg aria-hidden width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="block overflow-visible">
            <g fill="none" strokeWidth={6}>
              {events.slice(1).map((event, n) => {
                const i = n + 1;
                const d = segment(i);
                return (
                  <g key={event._key} className={stroke[event.stage]}>
                    <path d={d} className="opacity-20" />
                    <path
                      d={d}
                      pathLength={1}
                      strokeDasharray="1"
                      strokeDashoffset={i < step ? 0 : 1}
                      className="transition-[stroke-dashoffset] duration-500 ease-out motion-reduce:transition-none"
                    />
                  </g>
                );
              })}
            </g>

            {events.map((event, i) => {
              const call = calls.has(event._key);
              const terminal = i === last;
              const reached = i < step;
              const current = i === step - 1;
              const r = call ? 13 : terminal ? 11 : 8;
              return (
                <g key={event._key} className={cn("transition-opacity duration-300", !reached && "opacity-30")}>
                  {current && <circle cx={x(i)} cy={y(i)} r={r + 6} fill="none" strokeWidth={2} className={stroke[event.stage]} />}
                  <circle
                    // Remounts when the station becomes current, so the pulse plays once per arrival.
                    key={current ? `${scenarioKey}-now` : "idle"}
                    cx={x(i)}
                    cy={y(i)}
                    r={r}
                    strokeWidth={terminal ? 6 : 4}
                    className={cn(
                      "origin-center [transform-box:fill-box]",
                      stroke[event.stage],
                      call || reached ? fill[event.stage] : "fill-surface-2",
                      current && "animate-station"
                    )}
                  />
                  {labels && (
                    <text
                      x={x(i)}
                      y={event.stage === 3 ? branchY + 30 : mainY - 22}
                      textAnchor={i === 0 ? "start" : terminal ? "end" : "middle"}
                      className={cn("text-[11px] tabular-nums", current ? "fill-fg font-bold" : "fill-fg-faint")}
                      dx={i === 0 ? -PAD + 2 : terminal ? PAD - 2 : 0}
                    >
                      {event.time}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        )}
      </div>

      <ul className="mt-3 flex flex-wrap justify-end gap-x-4 gap-y-1 text-xs text-fg-faint">
        <li className="flex items-center gap-1.5">
          <Station kind="call" size="sm" />
          {mockLabels.legend.call}
        </li>
        <li className="flex items-center gap-1.5">
          <Station size="sm" className="bg-surface-2" />
          {mockLabels.legend.stop}
        </li>
      </ul>
    </div>
  );
}
