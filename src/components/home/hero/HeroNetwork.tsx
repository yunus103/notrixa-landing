"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Station, stageBg } from "@/components/site/Station";
import { heroCounters, heroNetwork, type HeroCounterId } from "@/content/hero";
import { NetworkMap } from "./NetworkMap";

function Counter({ value, label, swatch }: { value: number; label: string; swatch: string }) {
  const ref = useRef<HTMLElement>(null);

  // A small hop each time an order arrives; never on first render.
  useEffect(() => {
    if (value > 0) ref.current?.animate([{ transform: "none" }, { transform: "translateY(-4px)" }, { transform: "none" }], 350);
  }, [value]);

  return (
    <div>
      <b ref={ref} className="block text-[clamp(30px,2.7vw,38px)] leading-none font-extrabold tracking-[-0.02em] tabular-nums">
        {value.toLocaleString("tr-TR")}
      </b>
      <span className="mt-1.5 flex items-center gap-2 text-[14px] text-fg-muted">
        <i aria-hidden className={`h-1.5 w-[22px] flex-none rounded-full ${swatch}`} />
        {label}
      </span>
    </div>
  );
}

interface HeroNetworkProps {
  sampleNote?: string;
  /** Rendered on the left of the counter row (the integrations list). */
  aside?: React.ReactNode;
}

/** Map, live counters fed by orders reaching the end of their route, and the sample-data notes. */
export function HeroNetwork({ sampleNote, aside }: HeroNetworkProps) {
  const [counts, setCounts] = useState<Record<HeroCounterId, number>>({ del: 0, cut: 0, res: 0 });
  const onArrive = useCallback((id: HeroCounterId) => setCounts((c) => ({ ...c, [id]: c[id] + 1 })), []);

  return (
    <div>
      <NetworkMap onArrive={onArrive} sampleNote={sampleNote} />

      <div className="mt-3 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div className="min-w-0 lg:order-2">
          <div className="flex flex-wrap gap-x-11 gap-y-4">
            {heroCounters.map((c) => (
              <Counter key={c.id} value={counts[c.id]} label={c.label} swatch={stageBg[c.stage]} />
            ))}
          </div>
        </div>
        {aside && <div className="min-w-0 lg:order-1">{aside}</div>}
      </div>

      <div className="mt-4 flex flex-col gap-1.5 text-[13px] text-fg-faint sm:flex-row sm:justify-between sm:gap-6">
        <span>{heroNetwork.since}</span>
        <span className="flex items-center gap-2">
          <Station kind="call" size="sm" />
          {heroNetwork.callLegend}
        </span>
      </div>
    </div>
  );
}
