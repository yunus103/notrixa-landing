import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import type { ProblemSection } from "@/types";

// Stub: replaced by the designed section.
export function ReturnCostSection({ data }: { data: ProblemSection }) {
  return (
    <Section id="iade-maliyeti">
      <SectionHeader title={data.title} lead={data.intro} />
    </Section>
  );
}
