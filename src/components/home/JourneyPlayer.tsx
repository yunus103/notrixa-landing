"use client";

import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";
import { OrderTicket } from "./OrderTicket";
import { useJourney } from "./useJourney";
import type { Scenario, TitleDescription } from "@/types";

interface JourneyPlayerProps {
  stages: TitleDescription[];
  scenarios: Scenario[];
  scenariosIntro?: string;
  storeTitle?: string;
  storeText?: string;
  storeTags?: string[];
}

const controlClass =
  "grid size-10 place-items-center rounded-[3px] border border-ink bg-card-paper transition-colors hover:bg-ink hover:text-paper disabled:pointer-events-none disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

const padX = "px-5 sm:px-8 md:px-10 xl:px-14";

export function JourneyPlayer({ stages, scenarios, scenariosIntro, storeTitle, storeText, storeTags = [] }: JourneyPlayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const scenario = scenarios[active];
  const events = scenario.events ?? [];
  const { step, setStep, reduceMotion } = useJourney(events.length, { playing: inView && !paused, stepMs: 1000 });

  const finished = step >= events.length;
  const currentStage = events[step - 1]?.stage ?? 1;
  const printed = events.slice(0, step);
  const storeTag = [...printed].reverse().find((event) => event.tag?.startsWith("Notrixa:"))?.tag;

  const selectScenario = (index: number) => {
    setActive(index);
    setStep(1);
    setPaused(false);
  };
  const goTo = (next: number) => {
    setPaused(true);
    setStep(Math.min(Math.max(next, 1), events.length));
  };
  const replay = () => {
    setStep(1);
    setPaused(false);
  };

  return (
    <div ref={ref}>
      {/* Stage rail: highlights the stage the order is currently in */}
      <ol className="grid border-b border-ink md:grid-cols-3">
        {stages.map((stage, i) => {
          const isCurrent = i + 1 === currentStage;
          return (
            <li
              key={stage._key}
              className={cn(
                "relative border-rule py-8 md:border-r md:last:border-r-0 lg:py-10",
                padX,
                i > 0 && "border-t md:border-t-0"
              )}
            >
              <span
                aria-hidden
                className={cn("absolute inset-x-0 top-0 h-1 bg-signal transition-opacity duration-300", isCurrent ? "opacity-100" : "opacity-0")}
              />
              <p className="font-mono text-xs text-ink-2">{i + 1}. aşama</p>
              <h3 className="mt-2 text-xl font-semibold tracking-[-0.01em]">{stage.title}</h3>
              {stage.description && <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-ink-2">{stage.description}</p>}
            </li>
          );
        })}
      </ol>

      {/* Scenario picker and ticket */}
      {/* Mobile order: picker, ticket, controls. Desktop: picker and controls share the left column. */}
      <div className="grid lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:grid-rows-[auto_1fr]">
        <div className="border-b border-ink lg:col-start-1 lg:row-start-1 lg:border-r lg:border-b-0">
          {scenariosIntro && <p className={cn("pt-8 pb-4 text-[15px] text-ink-2 lg:pt-10", padX)}>{scenariosIntro}</p>}
          <div role="radiogroup" aria-label="Sipariş senaryosu" className="border-t border-rule">
            {scenarios.map((item, i) => (
              <button
                key={item._key}
                type="button"
                role="radio"
                aria-checked={i === active}
                onClick={() => selectScenario(i)}
                className={cn(
                  "relative block w-full border-b border-rule py-5 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ink",
                  padX,
                  i === active ? "bg-card-paper" : "hover:bg-paper-2"
                )}
              >
                <span aria-hidden className={cn("absolute inset-y-0 left-0 w-1 bg-signal", i === active ? "opacity-100" : "opacity-0")} />
                <span className="block font-medium">{item.title}</span>
                {item.summary && <span className="mt-1 block text-sm leading-snug text-ink-2">{item.summary}</span>}
              </button>
            ))}
          </div>

        </div>

        {!reduceMotion && (
          <div className={cn("flex items-end gap-2 border-b border-ink py-6 lg:col-start-1 lg:row-start-2 lg:border-r lg:border-b-0 lg:pt-8 lg:pb-10", padX)}>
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
              <p className="ml-2 self-center font-mono text-sm text-ink-2" aria-live="polite">
                {step} / {events.length}
              </p>
          </div>
        )}

        <div className="row-start-2 flex items-center justify-center border-b border-ink bg-paper-2 bg-ledger px-5 pt-10 pb-16 sm:px-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:border-b-0 lg:px-12 lg:py-16 xl:px-16">
          <OrderTicket scenario={scenario} stageNames={stages.map((stage) => stage.title)} visible={step} />
        </div>
      </div>

      {/* Write-back to the store, driven by the same scenario */}
      {storeTitle && (
        <div className="grid border-t border-ink lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
          <div className={cn("py-12 lg:border-r lg:border-ink lg:py-16", padX)}>
            <h3 className="max-w-[22ch] text-2xl leading-tight font-semibold tracking-[-0.02em] sm:text-3xl">{storeTitle}</h3>
            {storeText && <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-ink-2">{storeText}</p>}
          </div>
          <div className={cn("border-t border-ink py-12 lg:border-t-0 lg:py-16", padX)}>
            <div className="max-w-[620px] border border-ink bg-card-paper">
              <div className="flex items-center justify-between gap-4 border-b border-ink px-4 py-3">
                <p className="font-mono text-sm font-medium">Sipariş {scenario.orderNo}</p>
                <p className="font-mono text-[11px] text-ink-2">Mağaza paneli</p>
              </div>
              <div className="space-y-5 px-4 py-5">
                <div>
                  <p className="font-mono text-[10px] tracking-[0.08em] text-ink-2 uppercase">Etiket</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5">
                    {storeTags.map((tag) => (
                      <li
                        key={tag}
                        className={cn(
                          "rounded-[2px] border px-2 py-1 font-mono text-[11px] transition-colors duration-300",
                          tag === storeTag ? "border-ink bg-signal text-ink" : "border-rule text-ink-2/70"
                        )}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.08em] text-ink-2 uppercase">Sipariş notu</p>
                  <ol className="mt-2 min-h-[11rem] space-y-1 border border-dashed border-rule bg-paper px-3 py-2.5 font-mono text-[12px] leading-relaxed">
                    {printed.map((event) => (
                      <li key={event._key}>
                        <span className="text-ink-2">{event.time}</span> {event.text}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
