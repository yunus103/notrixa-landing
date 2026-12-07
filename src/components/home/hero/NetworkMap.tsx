"use client";

import { memo, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { useInView, useReducedMotion } from "framer-motion";
import { heroLines, heroNetwork, heroOutcomes, heroStations, type HeroCounterId, type HeroStationId } from "@/content/hero";
import { usePageVisible } from "./usePageVisible";

// Geometry follows the approved specimen (docs/design/direction-v5b-hat.html), viewBox 1400x340.
const STATIONS: Record<Exclude<HeroStationId, "bin">, { x: number; y: number; r: number; call?: boolean; terminal?: boolean }> = {
  start: { x: 60, y: 150, r: 11 },
  onay: { x: 260, y: 150, r: 18, call: true },
  kargo: { x: 440, y: 150, r: 11 },
  yola: { x: 620, y: 150, r: 11 },
  dag: { x: 800, y: 150, r: 11 },
  sube: { x: 920, y: 270, r: 11 },
  sup: { x: 1080, y: 270, r: 18, call: true },
  end: { x: 1320, y: 150, r: 16, terminal: true },
};
// The cancel branch ends in a buffer bar, not a disc.
const BIN = { x: 400, y: 70 };

type RouteId = "D" | "C" | "R";
const ROUTES: Record<RouteId, string> = {
  D: "M60 150 H1320",
  C: "M60 150 H260 C300 150 300 70 340 70 H400",
  R: "M60 150 H800 C860 150 860 270 920 270 H1120 C1180 270 1180 150 1240 150 H1320",
};
const ROUTE_IDS: RouteId[] = ["D", "C", "R"];

const STEP = 2; // lookup-table resolution in SVG units
const MAX_DOTS = 34;
const SEED_DOTS = 20;
const SPAWN_MS = 620;
const BASE_SPEED = 135; // SVG units per second
const BUBBLE_GAP_MS = 1300;
const BUBBLE_SHOW_MS = 1500;

// Labels: [x, y, anchor] for the name; the sub-label sits 20 units further from the line.
const LABELS: Record<HeroStationId, { x: number; y: number; anchor?: "middle"; noteDy?: number }> = {
  start: { x: 60, y: 192 },
  onay: { x: 260, y: 196, anchor: "middle" },
  bin: { x: 414, y: 76 },
  kargo: { x: 440, y: 192, anchor: "middle" },
  yola: { x: 620, y: 192, anchor: "middle" },
  dag: { x: 800, y: 118, anchor: "middle", noteDy: -20 },
  sube: { x: 920, y: 306, anchor: "middle" },
  sup: { x: 1080, y: 310, anchor: "middle" },
  end: { x: 1320, y: 192, anchor: "middle" },
};
const LEGEND_POS = [
  { x: 150, y: 16 },
  { x: 760, y: 16 },
  { x: 920, y: 318 },
];

// Reduced motion: a calm still frame with a few orders on the line.
const STILL_DOTS: { route: RouteId; at: number }[] = [
  { route: "D", at: 0.12 },
  { route: "C", at: 0.86 },
  { route: "D", at: 0.4 },
  { route: "D", at: 0.58 },
  { route: "R", at: 0.7 },
  { route: "D", at: 0.9 },
];

interface RouteTable {
  total: number;
  xs: Float32Array;
  ys: Float32Array;
  stops: { id: HeroStationId; len: number }[];
}

interface Dot {
  route: RouteId;
  s: number;
  next: number;
  v: number;
  slot: number;
}

const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];

function pickRoute(): RouteId {
  const r = Math.random();
  return r < 0.14 ? "C" : r < 0.32 ? "R" : "D";
}

function buildTable(path: SVGPathElement): RouteTable {
  const total = path.getTotalLength();
  const n = Math.ceil(total / STEP) + 1;
  const xs = new Float32Array(n);
  const ys = new Float32Array(n);
  const targets = [...Object.entries(STATIONS).map(([id, s]) => ({ id: id as HeroStationId, x: s.x, y: s.y })), { id: "bin" as const, ...BIN }];
  const best = targets.map(() => ({ d: Infinity, len: 0 }));
  for (let i = 0; i < n; i++) {
    const len = Math.min(total, i * STEP);
    const p = path.getPointAtLength(len);
    xs[i] = p.x;
    ys[i] = p.y;
    targets.forEach((t, k) => {
      const d = Math.hypot(p.x - t.x, p.y - t.y);
      if (d < best[k].d) best[k] = { d, len };
    });
  }
  const stops = targets
    .map((t, k) => ({ id: t.id, len: best[k].len, d: best[k].d }))
    // The origin station is where dots appear, not a stop they reach.
    .filter((s) => s.d < 3 && s.id !== "start")
    .sort((a, b) => a.len - b.len)
    .map(({ id, len }) => ({ id, len }));
  return { total, xs, ys, stops };
}

function pointAt(t: RouteTable, s: number) {
  const f = Math.min(s, t.total) / STEP;
  const i = Math.min(t.xs.length - 2, Math.floor(f));
  const k = f - i;
  return { x: t.xs[i] + (t.xs[i + 1] - t.xs[i]) * k, y: t.ys[i] + (t.ys[i + 1] - t.ys[i]) * k };
}

interface NetworkMapProps {
  onArrive: (id: HeroCounterId) => void;
  sampleNote?: string;
}

/**
 * The hero's live line network. Orders flow along three routes (delivered, filtered out before shipping,
 * rescued from the branch); call stations pulse and show a result. Animated by mutating SVG attributes in a
 * rAF loop; React renders the static map once.
 */
export const NetworkMap = memo(function NetworkMap({ onArrive, sampleNote }: NetworkMapProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const routeRefs = useRef<Partial<Record<RouteId, SVGPathElement | null>>>({});
  const stationRefs = useRef<Partial<Record<HeroStationId, SVGCircleElement | null>>>({});
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);
  const bubbleRefs = useRef<Partial<Record<"onay" | "sup", SVGGElement | null>>>({});
  const onArriveRef = useRef(onArrive);
  const sim = useRef<{ tables: Record<RouteId, RouteTable> | null; dots: Dot[]; free: number[]; seeded: boolean }>({
    tables: null,
    dots: [],
    free: [],
    seeded: false,
  });

  const inView = useInView(wrapRef, { amount: 0.1 });
  const visible = usePageVisible();
  const reduced = useReducedMotion();
  const running = inView && visible && reduced === false;
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    onArriveRef.current = onArrive;
  }, [onArrive]);

  // Measure the routes once; lookups per frame are then array reads.
  useEffect(() => {
    const paths = routeRefs.current;
    if (!paths.D || !paths.C || !paths.R) return;
    sim.current.tables = { D: buildTable(paths.D), C: buildTable(paths.C), R: buildTable(paths.R) };
    sim.current.free = Array.from({ length: MAX_DOTS }, (_, i) => MAX_DOTS - 1 - i);
  }, []);

  useEffect(() => {
    const state = sim.current;
    const { tables } = state;
    if (!tables) return;

    const place = (dot: Dot) => {
      const el = dotRefs.current[dot.slot];
      if (!el) return;
      const p = pointAt(tables[dot.route], dot.s);
      el.setAttribute("cx", p.x.toFixed(1));
      el.setAttribute("cy", p.y.toFixed(1));
      el.setAttribute("visibility", "visible");
    };
    const add = (route: RouteId, s: number) => {
      const slot = state.free.pop();
      if (slot === undefined) return;
      const stops = tables[route].stops;
      let next = 0;
      while (next < stops.length && stops[next].len <= s) next++;
      const dot = { route, s, next, v: 0.85 + Math.random() * 0.3, slot };
      state.dots.push(dot);
      place(dot);
    };
    const remove = (i: number) => {
      const [dot] = state.dots.splice(i, 1);
      dotRefs.current[dot.slot]?.setAttribute("visibility", "hidden");
      state.free.push(dot.slot);
    };

    if (reduced) {
      while (state.dots.length) remove(state.dots.length - 1);
      STILL_DOTS.forEach((d) => add(d.route, d.at * tables[d.route].total));
      state.seeded = false;
      return;
    }
    if (!running) return;

    if (!state.seeded) {
      while (state.dots.length) remove(state.dots.length - 1);
      for (let i = 0; i < SEED_DOTS; i++) {
        const route = pickRoute();
        add(route, Math.random() * tables[route].total * 0.95);
      }
      state.seeded = true;
    }

    const bubbles = bubbleRefs.current;
    const lastBubble: Record<string, number> = {};
    const hideTimers: Record<string, number> = {};
    const bubble = (id: "onay" | "sup", text: string) => {
      const now = performance.now();
      if (now - (lastBubble[id] ?? 0) < BUBBLE_GAP_MS) return;
      lastBubble[id] = now;
      const g = bubbles[id];
      const label = g?.querySelector("text");
      const rect = g?.querySelector("rect");
      if (!g || !label || !rect) return;
      label.textContent = text;
      const w = label.getComputedTextLength() + 32;
      const s = STATIONS[id];
      // Onay: above-left of the station, clear of the cancel branch. Süpervizör: centred above.
      const x = id === "onay" ? Math.max(4, s.x - 34 - w) : s.x - w / 2;
      const y = id === "onay" ? s.y - 66 : s.y - 70;
      rect.setAttribute("x", String(x));
      rect.setAttribute("y", String(y));
      rect.setAttribute("width", String(w));
      label.setAttribute("x", String(x + 16));
      label.setAttribute("y", String(y + 21));
      g.setAttribute("data-show", "");
      window.clearTimeout(hideTimers[id]);
      hideTimers[id] = window.setTimeout(() => g.removeAttribute("data-show"), BUBBLE_SHOW_MS);
    };
    const pulse = (id: HeroStationId) => {
      stationRefs.current[id]?.animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.45)", offset: 0.4 }, { transform: "scale(1)" }],
        { duration: 500, easing: "ease-out" }
      );
    };

    let last = performance.now();
    let acc = 0;
    let raf = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      acc += dt * 1000;
      if (acc > SPAWN_MS && state.dots.length < MAX_DOTS) {
        acc = 0;
        add(pickRoute(), 0);
      }
      for (let i = state.dots.length - 1; i >= 0; i--) {
        const dot = state.dots[i];
        const table = tables[dot.route];
        // Ease down near stations, like a train pulling in.
        let near = Infinity;
        for (const st of table.stops) near = Math.min(near, Math.abs(st.len - dot.s));
        dot.s += BASE_SPEED * dot.v * (0.28 + 0.72 * Math.min(1, near / 70)) * dt;
        while (dot.next < table.stops.length && table.stops[dot.next].len <= dot.s) {
          const id = table.stops[dot.next].id;
          dot.next++;
          pulse(id);
          if (id === "onay") bubble("onay", pick(dot.route === "C" ? heroOutcomes.cut : heroOutcomes.onay));
          if (id === "sup") bubble("sup", pick(heroOutcomes.sup));
        }
        if (dot.s >= table.total) {
          if (dot.route === "C") onArriveRef.current("cut");
          else {
            onArriveRef.current("del");
            if (dot.route === "R") onArriveRef.current("res");
          }
          remove(i);
          continue;
        }
        place(dot);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      Object.values(hideTimers).forEach((t) => window.clearTimeout(t));
      Object.values(bubbles).forEach((g) => g?.removeAttribute("data-show"));
    };
  }, [running, reduced]);

  return (
    // Below lg the map keeps a readable size and scrolls sideways rather than shrinking its labels. The right edge
    // fades out and a hint points along the line until the visitor scrolls, so the cut-off reads as "more this way".
    <div className="relative">
      <div
        ref={wrapRef}
        onScroll={scrolled ? undefined : () => setScrolled(true)}
        className="scroll-thin -mx-5 overflow-x-auto px-5 max-lg:[mask-image:linear-gradient(to_right,#000_calc(100%-56px),transparent)] sm:-mx-8 sm:px-8 lg:mx-0 lg:overflow-visible lg:px-0"
      >
        <svg viewBox="0 0 1400 340" role="img" aria-label={heroNetwork.mapLabel} className="block h-auto w-full min-w-[1000px] overflow-visible">
          <g fontSize="15" fontWeight="700">
            {heroLines.map((line, i) => (
              <g key={line.stage}>
                <rect x={LEGEND_POS[i].x} y={LEGEND_POS[i].y} width="30" height="8" rx="4" style={{ fill: `var(--stage-${line.stage})` }} />
                <text x={LEGEND_POS[i].x + 40} y={LEGEND_POS[i].y + 9} className="fill-fg">
                  {line.label}
                  <tspan dx="8" fontWeight="500">
                    {line.name}
                  </tspan>
                </text>
              </g>
            ))}
            {sampleNote && (
              <text x="1380" y="25" textAnchor="end" fontSize="13" fontWeight="500" className="fill-fg-faint">
                {sampleNote}
              </text>
            )}
          </g>

          <g fill="none" strokeWidth="12" strokeLinecap="round">
            <path d="M260 150 C300 150 300 70 340 70 H400" strokeWidth="8" className="stroke-stage-1" />
            <path d="M800 150 C860 150 860 270 920 270 H1120 C1180 270 1180 150 1240 150" className="stroke-stage-3" />
            <path d="M440 150 H1360" className="stroke-stage-2" />
            <path d="M40 150 H440" className="stroke-stage-1" />
          </g>
          <rect x="398" y="58" width="8" height="24" rx="3" className="fill-stage-1" />

          <g fill="none" stroke="none">
            {ROUTE_IDS.map((id) => (
              <path key={id} d={ROUTES[id]} ref={(el) => void (routeRefs.current[id] = el)} />
            ))}
          </g>

          {(Object.keys(STATIONS) as (keyof typeof STATIONS)[]).map((id) => {
            const s = STATIONS[id];
            return (
              <circle
                key={id}
                ref={(el) => void (stationRefs.current[id] = el)}
                cx={s.x}
                cy={s.y}
                r={s.r}
                strokeWidth={s.terminal ? 7 : 5}
                className={`${s.call ? "fill-fg" : "fill-bg"} origin-center stroke-fg [transform-box:fill-box]`}
              />
            );
          })}

          <g>
            {Array.from({ length: MAX_DOTS }, (_, i) => (
              <circle key={i} ref={(el) => void (dotRefs.current[i] = el)} r="6" visibility="hidden" className="fill-fg" />
            ))}
          </g>

          <g fontSize="17" fontWeight="700" className="fill-fg">
            {(Object.keys(LABELS) as HeroStationId[]).map((id) => (
              <text key={id} x={LABELS[id].x} y={LABELS[id].y} textAnchor={LABELS[id].anchor}>
                {heroStations[id].label}
              </text>
            ))}
          </g>
          <g fontSize="14" className="fill-fg-muted">
            {(Object.keys(LABELS) as HeroStationId[]).map((id) => {
              const note = heroStations[id].note;
              if (!note) return null;
              const l = LABELS[id];
              return (
                <text key={id} x={l.x} y={l.y + (l.noteDy ?? 20)} textAnchor={l.anchor}>
                  {note}
                </text>
              );
            })}
          </g>

          {(["onay", "sup"] as const).map((id) => (
            <g
              key={id}
              ref={(el) => void (bubbleRefs.current[id] = el)}
              aria-hidden
              className="translate-y-1.5 opacity-0 transition-[opacity,translate] duration-250 data-[show]:translate-y-0 data-[show]:opacity-100"
            >
              <rect rx="16" height="32" className="fill-fg" />
              <text fontSize="15" fontWeight="700" className="fill-bg" />
            </g>
          ))}
        </svg>
      </div>
      <span
        aria-hidden
        className={`pointer-events-none absolute right-0 bottom-3 flex items-center gap-1.5 rounded-full bg-fg py-1.5 pr-2.5 pl-3 text-[13px] font-semibold text-bg transition-opacity duration-300 lg:hidden ${scrolled ? "opacity-0" : "opacity-100"}`}
      >
        {heroNetwork.scrollHint}
        <ArrowRight size={14} strokeWidth={2.5} className="motion-safe:animate-[nudge-x_1.6s_ease-in-out_infinite]" />
      </span>
    </div>
  );
});
