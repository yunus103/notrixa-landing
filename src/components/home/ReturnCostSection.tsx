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
  const calculator = hasCalculator(data);
  return (
    <Section id={calculator ? undefined : "iade-maliyeti"} background="label" className="overflow-x-clip [@media(max-height:800px)]:pt-14">
      <SectionHeader title={data.title} lead={data.intro} className="[@media(max-height:800px)]:mb-8" />
      {/* The hero link lands on the calculator itself (global scroll-padding clears the sticky header);
          the heading may scroll above, but the whole block fits one laptop viewport. */}
      {calculator && (
        <div id="iade-maliyeti">
          <ReturnCostCalculator data={data} />
        </div>
      )}
    </Section>
  );
}
