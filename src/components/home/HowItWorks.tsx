import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { JourneyPlayer } from "./JourneyPlayer";
import { StageLines } from "./how-it-works/StageLines";
import type { HowItWorksSection, Scenario } from "@/types";

export function HowItWorks({ data, scenarios }: { data?: HowItWorksSection; scenarios: Scenario[] }) {
  if (!data?.enabled) return null;

  return (
    <Section id="nasil-calisir" className="overflow-x-clip">
      <SectionHeader title={data.title} lead={data.intro} />
      {data.stages && data.stages.length > 0 && <StageLines stages={data.stages} />}
      {data.showScenarios && scenarios.length > 0 && (
        <div className="mt-[clamp(56px,7vw,104px)]">
          <JourneyPlayer
            stages={data.stages ?? []}
            scenarios={scenarios}
            scenariosTitle={data.scenariosTitle}
            scenariosIntro={data.scenariosIntro}
            storeTitle={data.storeTitle}
            storeText={data.storeText}
            storeTags={data.storeTags}
          />
        </div>
      )}
    </Section>
  );
}
