"use client";

import { useEffect, useRef } from "react";
import { cities, marmaraSea, turkeyOutline, type FeedEntry, type FeedTone, type LonLat } from "@/content/hero";

// Logical drawing space; the canvas is scaled to its CSS width and the device pixel ratio.
const W = 900;
const H = 420;
const LON0 = 25.6;
const LON1 = 45.2;
const LAT0 = 35.6;
const LAT1 = 42.3;
const PING_MS = 2600;

// Marks keep a readable on-screen size when the map is drawn small (hero side rail).
const boostFor = (width: number) => Math.max(1, 360 / width);

const x = (lon: number) => ((lon - LON0) / (LON1 - LON0)) * W;
const y = (lat: number) => ((LAT1 - lat) / (LAT1 - LAT0)) * H;

function inside([px, py]: LonLat, poly: LonLat[]) {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > py !== yj > py && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
}

const gridDots: [number, number][] = [];
for (let lat = LAT0; lat <= LAT1; lat += 0.23) {
  for (let lon = LON0; lon <= LON1; lon += 0.23 * 1.25) {
    if (inside([lon, lat], turkeyOutline) && !inside([lon, lat], marmaraSea)) gridDots.push([x(lon), y(lat)]);
  }
}

interface Ping {
  city: string;
  tone: FeedTone;
  start: number;
}

type Palette = Record<FeedTone | "dot", string>;

function readPalette(el: HTMLElement): Palette {
  const css = getComputedStyle(el);
  const v = (name: string) => css.getPropertyValue(name).trim();
  return { dot: v("--dot"), ok: v("--ok"), warn: v("--warn"), bad: v("--bad"), neutral: v("--fg-muted") };
}

function drawDotLayer(layer: HTMLCanvasElement, width: number, height: number, dpr: number, color: string) {
  layer.width = Math.round(width * dpr);
  layer.height = Math.round(height * dpr);
  const ctx = layer.getContext("2d");
  if (!ctx) return;
  const k = (width / W) * dpr;
  const r = Math.min(3 * boostFor(width), 5);
  ctx.setTransform(k, 0, 0, k, 0, 0);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (const [dx, dy] of gridDots) {
    ctx.moveTo(dx + r, dy);
    ctx.arc(dx, dy, r, 0, Math.PI * 2);
  }
  ctx.fill();
}

interface DotMapProps {
  entries: FeedEntry[];
  /** Ping animations run only while true (in view, tab visible, motion allowed). */
  animate: boolean;
  label: string;
}

export function DotMap({ entries, animate, label }: DotMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scene = useRef({
    layer: null as HTMLCanvasElement | null,
    palette: null as Palette | null,
    width: 0,
    dpr: 1,
    entries,
    pings: [] as Ping[],
    lastId: entries[0]?.id ?? 0,
    raf: 0,
  });

  const frame = useRef<(now: number) => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const s = scene.current;
    s.layer = document.createElement("canvas");
    s.palette = readPalette(canvas);

    const render = (now: number) => {
      const { layer, palette, width, dpr } = s;
      if (!layer || !palette || width === 0) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(layer, 0, 0);
      const k = (width / W) * dpr;
      const b = boostFor(width);
      ctx.setTransform(k, 0, 0, k, 0, 0);

      // Recent orders stay marked; new ones get an expanding ring.
      ctx.globalAlpha = 0.55;
      for (const entry of s.entries) {
        const c = cities[entry.city];
        if (!c) continue;
        ctx.fillStyle = palette[entry.tone];
        ctx.beginPath();
        ctx.arc(x(c[0]), y(c[1]), 4.5 * b, 0, Math.PI * 2);
        ctx.fill();
      }

      s.pings = s.pings.filter((p) => now - p.start < PING_MS);
      for (const p of s.pings) {
        const c = cities[p.city];
        const t = (now - p.start) / PING_MS;
        ctx.strokeStyle = palette[p.tone];
        ctx.fillStyle = palette[p.tone];
        ctx.lineWidth = 2.5 * b;
        ctx.globalAlpha = 1 - t;
        ctx.beginPath();
        ctx.arc(x(c[0]), y(c[1]), (8 + t * 36) * b, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(x(c[0]), y(c[1]), 6.5 * b, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      s.raf = s.pings.length > 0 ? requestAnimationFrame(frame.current) : 0;
    };
    frame.current = render;

    const resize = () => {
      const width = canvas.clientWidth;
      if (width === 0) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const height = (width * H) / W;
      s.width = width;
      s.dpr = dpr;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      if (s.layer && s.palette) drawDotLayer(s.layer, width, height, dpr, s.palette.dot);
      if (!s.raf) render(performance.now());
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(s.raf);
      s.raf = 0;
    };
  }, []);

  useEffect(() => {
    const s = scene.current;
    s.entries = entries;
    const newest = entries[0];
    if (newest && newest.id > s.lastId) {
      s.lastId = newest.id;
      if (animate) s.pings.push({ city: newest.city, tone: newest.tone, start: performance.now() });
    }
    if (!s.raf) frame.current(performance.now());
  }, [entries, animate]);

  useEffect(() => {
    const s = scene.current;
    if (animate || !s.raf) return;
    // Paused: drop running rings and leave a still frame.
    cancelAnimationFrame(s.raf);
    s.raf = 0;
    s.pings = [];
    frame.current(performance.now());
  }, [animate]);

  return <canvas ref={canvasRef} role="img" aria-label={label} className="block aspect-[900/420] w-full" />;
}
