import { Section } from "@/components/site/Section";
import { ButtonLink } from "@/components/site/ButtonLink";
import type { FinalCtaSection as FinalCtaSectionData } from "@/types";
import { FinalCtaCard } from "./final-cta/FinalCtaCard";

export function FinalCtaSection({ data }: { data: FinalCtaSectionData }) {
  return (
    <Section id="iletisime-gecin" className="pt-0">
      <FinalCtaCard calcLine={data.calcLine}>
        <h2 className="text-chrome max-w-[18ch] text-balance text-[clamp(32px,4.4vw,60px)] leading-[1.02] font-semibold tracking-[-0.04em]">{data.title}</h2>
        {data.text && <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-fg-muted sm:text-[17px]">{data.text}</p>}
        {(data.primaryButton || data.secondaryButton) && (
          <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            {data.primaryButton && <ButtonLink button={data.primaryButton} size="lg" arrow className="w-full sm:w-auto" />}
            {data.secondaryButton && <ButtonLink button={data.secondaryButton} variant="secondary" size="lg" className="w-full sm:w-auto" />}
          </div>
        )}
      </FinalCtaCard>
    </Section>
  );
}
