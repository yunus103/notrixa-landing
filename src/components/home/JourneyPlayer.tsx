"use client";

import { useEffect, useId, useRef, useState } from "react";
import { MotionConfig, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { mockLabels } from "@/content/scenarios";
import { OrderPanel } from "./how-it-works/OrderPanel";
import { ScenarioOutcome } from "./how-it-works/ScenarioOutcome";
import { ScenarioTabs } from "./how-it-works/ScenarioTabs";
import { StoreWriteBack } from "./how-it-works/StoreWriteBack";
import { useJourney } from "./useJourney";
import type { Scenario } from "@/types";

interface JourneyPlayerProps {
  stageNames: string[];
  scenarios: Scenario[];
  scenariosIntro?: string;
  storeTitle?: string;
  storeText?: string;
  storeTags?: string[];
}

const STEP_MS = 1600;
// Pause on a finished scenario before autoplay moves to the next one.
const NEXT_SCENARIO_MS = 4200;

const controlClass =
  "grid size-11 flex-none place-items-center rounded-[10px] border border-line bg-surface-2 text-fg-muted transition-colors hover:border-line-strong hover:bg-surface-3 hover:text-fg disabled:pointer-events-none disabled:opacity-35";

export function JourneyPlayer({ stageNames, scenarios, scenariosIntro, storeTitle, storeText, storeTags = [] }: JourneyPlayerProps) {
  const idBase = useId();
  const ref = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  // Once the visitor picks a scenario or steps manually, autoplay stays on that scenario.
  const [interacted, setInteracted] = useState(false);

  const scenario = scenarios[active];
  const events = scenario.events ?? [];
  const playing = inView && !paused && !hovered;
  const { step, setStep, reduceMotion } = useJourney(events.length, { playing, stepMs: STEP_MS });
  const finished = step >= events.length;

  useEffect(() => {
    if (!finished || !playing || interacted || reduceMotion) return;
    const timer = setTimeout(() => {
      setActive((current) => (current + 1) % scenarios.length);
      setStep(1);
    }, NEXT_SCENARIO_MS);
    return () => clearTimeout(timer);
  }, [finished, playing, interacted, reduceMotion, scenarios.length, setStep]);

  const selectScenario = (index: number, source: "click" | "key") => {
    setInteracted(true);
    setActive(index);
    setStep(1);
    setPaused(false);
    // On stacked layouts the panel sits below the tabs; bring it into view after a tap.
    const panel = panelRef.current;
    if (source !== "click" || !panel || !window.matchMedia("(max-width: 1023px)").matches) return;
    const { top } = panel.getBoundingClientRect();
    if (top < 0 || top > window.innerHeight * 0.5) panel.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
  };
  const goTo = (next: number) => {
    setInteracted(true);
    setPaused(true);
    setStep(Math.min(Math.max(next, 1), events.length));
  };
  const replay = () => {
    setStep(1);
    setPaused(false);
  };

  const controls = !reduceMotion && (
    <div className="flex items-center gap-2">
      <button type="button" onClick={replay} aria-label="Baştan oynat" className={controlClass}>
        <RotateCcw size={16} />
      </button>
      <button
        type="button"
        onClick={() => (finished ? replay() : setPaused(!paused))}
        aria-label={paused || finished ? "Oynat" : "Duraklat"}
        className={controlClass}
      >
        {paused || finished ? <Play size={16} /> : <Pause size={16} />}
      </button>
      <button type="button" onClick={() => goTo(step - 1)} disabled={step <= 1} aria-label="Önceki adım" className={controlClass}>
        <ChevronLeft size={16} />
      </button>
      <button type="button" onClick={() => goTo(step + 1)} disabled={finished} aria-label="Sonraki adım" className={controlClass}>
        <ChevronRight size={16} />
      </button>
      <span aria-hidden className="ml-2 hidden h-1 flex-1 overflow-hidden rounded-full bg-surface-4 sm:block">
        <span className="block h-full rounded-full bg-accent transition-[width] duration-500 ease-out" style={{ width: `${(step / events.length) * 100}%` }} />
      </span>
      <p className="ml-auto font-mono text-xs text-fg-muted sm:ml-2">
        {step} / {events.length}
      </p>
    </div>
  );

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={ref}
        onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        className="mt-[clamp(48px,6vw,80px)] grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12"
      >
        <div className="flex flex-col gap-5 lg:sticky lg:top-[calc(var(--header-h)+32px)] lg:self-start">
          {scenariosIntro && <p className="max-w-[44ch] text-[15px] leading-relaxed text-fg-muted sm:text-base">{scenariosIntro}</p>}
          <ScenarioTabs scenarios={scenarios} active={active} progress={step / events.length} idBase={idBase} onSelect={selectScenario} />
          <div className="hidden lg:block">
            <ScenarioOutcome scenario={scenario} finished={finished} />
          </div>
        </div>

        <div ref={panelRef}>
          <OrderPanel
            scenario={scenario}
            stageNames={stageNames}
            step={step}
            id={`${idBase}-panel`}
            labelledBy={`${idBase}-tab-${active}`}
            controls={controls}
          />
          <p className="mt-3 font-mono text-xs text-fg-faint">{mockLabels.sample}</p>
        </div>
      </div>

      {storeTitle && <StoreWriteBack title={storeTitle} text={storeText} storeTags={storeTags} scenarios={scenarios} active={active} step={step} />}
    </MotionConfig>
  );
}
