import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { JourneyPlayer } from "./JourneyPlayer";
import type { HowItWorksSection, Scenario } from "@/types";

export function HowItWorks({ data, scenarios }: { data?: HowItWorksSection; scenarios: Scenario[] }) {
  if (!data?.enabled) return null;

  return (
    <Section id="nasil-calisir" background="signal" className="overflow-x-clip">
      <SectionHeader title={data.title} lead={data.intro} />
      {scenarios.length > 0 && (
        <JourneyPlayer
          stages={data.stages ?? []}
          scenarios={scenarios}
          scenariosTitle={data.scenariosTitle}
          scenariosIntro={data.scenariosIntro}
          storeTitle={data.storeTitle}
          storeText={data.storeText}
          storeTags={data.storeTags}
        />
      )}
    </Section>
  );
}
