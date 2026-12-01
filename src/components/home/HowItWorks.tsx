import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { JourneyPlayer } from "./JourneyPlayer";
import { StageCards } from "./how-it-works/StageCards";
import type { HowItWorksSection, Scenario } from "@/types";

export function HowItWorks({ data, scenarios }: { data?: HowItWorksSection; scenarios: Scenario[] }) {
  if (!data?.enabled) return null;
  const stages = data.stages ?? [];

  return (
    <Section id="nasil-calisir">
      <SectionHeader title={data.title} lead={data.intro} />
      <StageCards stages={stages} />
      {scenarios.length > 0 && (
        <JourneyPlayer
          stageNames={stages.map((stage) => stage.title)}
          scenarios={scenarios}
          scenariosIntro={data.scenariosIntro}
          storeTitle={data.storeTitle}
          storeText={data.storeText}
          storeTags={data.storeTags}
        />
      )}
    </Section>
  );
}
