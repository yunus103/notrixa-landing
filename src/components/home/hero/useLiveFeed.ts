"use client";

import { useEffect, useRef, useState } from "react";
import { CONFIRMED_LABEL, cities, feedEvents, heroToday, initialFeed, type FeedEntry } from "@/content/hero";

const MAX_ROWS = 9;
const INTERVAL_MS = 1900;

const cityNames = Object.keys(cities);
const totalWeight = feedEvents.reduce((sum, e) => sum + e.weight, 0);

function pickEvent() {
  let r = Math.random() * totalWeight;
  for (const event of feedEvents) {
    r -= event.weight;
    if (r < 0) return event;
  }
  return feedEvents[0];
}

function toClock(minutes: number) {
  const h = Math.floor(minutes / 60) % 24;
  const m = minutes % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function parseClock(time: string) {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}

/** Rotating mock order feed. Ticks only while `running`; the clock is mocked so SSR markup stays stable. */
export function useLiveFeed(running: boolean) {
  const [state, setState] = useState({ entries: initialFeed, today: heroToday.start });
  const cursor = useRef({ id: initialFeed[0].id, minute: parseClock(initialFeed[0].time) });

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      const event = pickEvent();
      cursor.current.id += 1;
      cursor.current.minute += 1;
      const entry: FeedEntry = {
        id: cursor.current.id,
        time: toClock(cursor.current.minute),
        city: cityNames[Math.floor(Math.random() * cityNames.length)],
        label: event.label,
        tone: event.tone,
      };
      setState((prev) => ({
        entries: [entry, ...prev.entries].slice(0, MAX_ROWS),
        today: event.label === CONFIRMED_LABEL ? prev.today + 1 : prev.today,
      }));
    }, INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [running]);

  return state;
}
