import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import type { CalculatorInput, CalculatorInputKey, CalculatorSection, ProblemSection } from "@/types";
import { ReturnCostCalculator } from "./return-cost/ReturnCostCalculator";

const inputKeys: CalculatorInputKey[] = ["outboundShipping", "returnShipping", "codFee", "adCost", "operations", "monthlyOrders", "returnRate"];

const isUsable = (input?: CalculatorInput) =>
  !!input && [input.defaultValue, input.min, input.max, input.step].every((n) => typeof n === "number");

// A cleared input config in Studio hides the calculator instead of crashing the page.
function hasCalculator(data: ProblemSection): data is CalculatorSection {
  return inputKeys.every((key) => isUsable(data[key]));
}

export function ReturnCostSection({ data }: { data: ProblemSection }) {
  return (
    <Section className="[@media(max-height:800px)]:pt-14">
      {/* Anchor sits right above the heading so the hero link skips the section padding;
          the global scroll-padding keeps it clear of the sticky header. */}
      <div id="iade-maliyeti" />
      <SectionHeader title={data.title} lead={data.intro} className="[@media(max-height:800px)]:mb-8" />
      {hasCalculator(data) && <ReturnCostCalculator data={data} />}
    </Section>
  );
}
