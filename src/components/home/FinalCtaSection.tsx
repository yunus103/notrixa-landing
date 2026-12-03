import { Section } from "@/components/site/Section";
import { ButtonLink } from "@/components/site/ButtonLink";
import type { FinalCtaSection as FinalCtaSectionData } from "@/types";
import { FinalCtaBand } from "./final-cta/FinalCtaBand";

export function FinalCtaSection({ data }: { data: FinalCtaSectionData }) {
  return (
    <Section id="iletisime-gecin" background="raised">
      <FinalCtaBand calcLine={data.calcLine}>
        <h2 className="max-w-[20ch] text-[clamp(30px,3.6vw,48px)] leading-[1.08] font-semibold tracking-[-0.022em] text-balance text-fg">{data.title}</h2>
        {data.text && <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-fg-muted sm:text-[17px]">{data.text}</p>}
        {(data.primaryButton || data.secondaryButton) && (
          <div className="mt-8 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            {data.primaryButton && <ButtonLink button={data.primaryButton} size="lg" arrow className="w-full sm:w-auto" />}
            {data.secondaryButton && <ButtonLink button={data.secondaryButton} variant="secondary" size="lg" className="w-full sm:w-auto" />}
          </div>
        )}
      </FinalCtaBand>
    </Section>
  );
}
