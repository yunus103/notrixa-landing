import { Section } from "@/components/site/Section";
import { ButtonLink } from "@/components/site/ButtonLink";
import type { FinalCtaSection as FinalCtaSectionData } from "@/types";

export function FinalCtaSection({ data }: { data: FinalCtaSectionData }) {
  return (
    <Section id="iletisime-gecin" className="pt-0">
      <div className="relative grid gap-8 overflow-hidden rounded-3xl border border-line bg-surface-2 bg-accent-glow p-[clamp(28px,7vw,96px)] lg:grid-cols-[minmax(0,1.2fr)_auto] lg:items-end lg:gap-12">
        {/* Hairline highlight along the top edge */}
        <span aria-hidden className="absolute inset-x-[10%] top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.22),transparent)]" />
        <div>
          <h2 className="text-chrome max-w-[16ch] text-balance text-[clamp(32px,4.4vw,60px)] leading-[1.02] font-semibold tracking-[-0.04em]">{data.title}</h2>
          {data.text && <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-fg-muted sm:text-[17px]">{data.text}</p>}
        </div>
        {(data.primaryButton || data.secondaryButton) && (
          <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
            {data.primaryButton && <ButtonLink button={data.primaryButton} size="lg" arrow className="w-full sm:w-auto" />}
            {data.secondaryButton && <ButtonLink button={data.secondaryButton} variant="secondary" size="lg" className="w-full sm:w-auto" />}
          </div>
        )}
      </div>
    </Section>
  );
}
