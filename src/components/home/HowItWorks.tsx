import { JourneyPlayer } from "./JourneyPlayer";
import type { HowItWorksSection, Scenario } from "@/types";

export function HowItWorks({ data, scenarios }: { data?: HowItWorksSection; scenarios: Scenario[] }) {
  if (!data?.enabled) return null;

  return (
    <section id="nasil-calisir" aria-labelledby="nasil-calisir-title" className="scroll-mt-16 border-b border-ink">
      <div className="grid gap-6 border-b border-ink px-5 pt-16 pb-12 sm:px-8 md:px-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16 lg:pt-24 lg:pb-16 xl:px-14">
        <h2 id="nasil-calisir-title" className="max-w-[22ch] text-3xl leading-[1.08] font-semibold tracking-[-0.025em] sm:text-4xl xl:text-5xl">
          {data.title}
        </h2>
        {data.intro && <p className="max-w-[48ch] text-[17px] leading-relaxed text-ink-2">{data.intro}</p>}
      </div>
      <JourneyPlayer
        stages={data.stages ?? []}
        scenarios={scenarios}
        scenariosIntro={data.scenariosIntro}
        storeTitle={data.storeTitle}
        storeText={data.storeText}
        storeTags={data.storeTags}
      />
    </section>
  );
}
