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
import type { Scenario, TitleDescription } from "@/types";

interface JourneyPlayerProps {
  stages: TitleDescription[];
  scenarios: Scenario[];
  scenariosTitle?: string;
  scenariosIntro?: string;
  storeTitle?: string;
  storeText?: string;
  storeTags?: string[];
}

const STEP_MS = 1600;
// Pause on a finished scenario before autoplay moves to the next one.
const NEXT_SCENARIO_MS = 4200;

const controlClass =
  "grid size-10 flex-none place-items-center rounded-[2px] border border-line-strong bg-surface-2 text-fg transition-colors hover:bg-accent hover:text-on-accent active:translate-y-px disabled:pointer-events-none disabled:opacity-35 lg:size-9";

// Playback also stops in a hidden tab, not only offscreen.
function usePageVisible() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const update = () => setVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  return visible;
}

export function JourneyPlayer({ stages, scenarios, scenariosTitle, scenariosIntro, storeTitle, storeText, storeTags = [] }: JourneyPlayerProps) {
  const idBase = useId();
  const ref = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const pageVisible = usePageVisible();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  // Once the visitor picks a scenario or steps manually, autoplay stays on that scenario.
  const [interacted, setInteracted] = useState(false);

  const scenario = scenarios[active];
  const events = scenario.events ?? [];
  const playing = inView && pageVisible && !paused && !hovered;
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
    // On stacked layouts keep the whole panel on screen after a tap.
    const panel = panelRef.current;
    if (source !== "click" || !panel || !window.matchMedia("(max-width: 1023px)").matches) return;
    const { top, bottom } = panel.getBoundingClientRect();
    if (top < 0 || bottom > window.innerHeight) panel.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "nearest" });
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
      <p className="ml-auto text-xs font-semibold text-fg-muted tabular-nums">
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
        className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-10"
      >
        <div className="flex min-w-0 flex-col gap-3 lg:gap-4">
          {(scenariosTitle || scenariosIntro) && (
            <div className="flex flex-col gap-1">
              {scenariosTitle && <h3 className="type-h3 text-fg">{scenariosTitle}</h3>}
              {scenariosIntro && <p className="text-[15px] leading-relaxed text-fg-muted">{scenariosIntro}</p>}
            </div>
          )}
          <ScenarioTabs
            scenarios={scenarios}
            active={active}
            idBase={idBase}
            reduceMotion={!!reduceMotion}
            onSelect={selectScenario}
          />
          <div className="hidden lg:block">
            <ScenarioOutcome scenario={scenario} finished={finished} />
          </div>
        </div>

        <div ref={panelRef} className="min-w-0 scroll-mt-[calc(var(--header-h)+12px)]">
          <OrderPanel
            scenario={scenario}
            stages={stages}
            step={step}
            reduceMotion={!!reduceMotion}
            id={`${idBase}-panel`}
            labelledBy={`${idBase}-tab-${active}`}
            controls={controls}
          />
          <p className="mt-4 text-xs text-fg-faint">{mockLabels.sample}</p>
        </div>
      </div>

      {storeTitle && (
        <StoreWriteBack
          title={storeTitle}
          text={storeText}
          storeTags={storeTags}
          scenarios={scenarios}
          active={active}
          step={step}
        />
      )}
    </MotionConfig>
  );
}
