import { Section } from "@/components/site/Section";
import { ButtonLink } from "@/components/site/ButtonLink";
import type { FinalCtaSection as FinalCtaSectionData } from "@/types";
import { FinalCtaBand } from "./final-cta/FinalCtaBand";

export function FinalCtaSection({ data }: { data: FinalCtaSectionData }) {
  return (
    <Section id="iletisime-gecin" background="ink" className="overflow-x-clip">
      <FinalCtaBand calcLine={data.calcLine}>
        <h2 className="type-display max-w-[16ch] text-balance text-fg">{data.title}</h2>
        {data.text && <p className="type-lead mt-6 max-w-[52ch] text-fg-muted">{data.text}</p>}
        {(data.primaryButton || data.secondaryButton) && (
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {data.primaryButton && <ButtonLink button={data.primaryButton} size="lg" arrow className="w-full sm:w-auto" />}
            {data.secondaryButton && <ButtonLink button={data.secondaryButton} variant="secondary" size="lg" className="w-full sm:w-auto" />}
          </div>
        )}
      </FinalCtaBand>
    </Section>
  );
}
