import { ButtonLink } from "@/components/site/ButtonLink";
import { Container } from "@/components/site/Container";
import type { FinalCtaSection } from "@/types";

/** Closing demo call-to-action for inner pages; copy comes from the homepage "Son çağrı" group. */
export function PageCta({ cta }: { cta?: Pick<FinalCtaSection, "title" | "text" | "primaryButton" | "secondaryButton"> | null }) {
  if (!cta?.title) return null;

  return (
    <section className="py-[clamp(56px,8vw,112px)]">
      <Container>
        <div className="grid gap-8 rounded-3xl border border-line bg-surface-1 bg-accent-glow p-[clamp(28px,6vw,80px)] md:grid-cols-[minmax(0,1.2fr)_auto] md:items-end">
          <div>
            <h2 className="max-w-[18ch] text-[clamp(28px,3.6vw,48px)] leading-[1.06] font-semibold tracking-[-0.035em] text-balance">{cta.title}</h2>
            {cta.text && <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-fg-muted sm:text-[17px]">{cta.text}</p>}
          </div>
          {(cta.primaryButton?.href || cta.secondaryButton?.href) && (
            <div className="flex flex-wrap gap-3">
              {cta.primaryButton?.href && <ButtonLink button={cta.primaryButton} size="lg" arrow className="w-full sm:w-auto" />}
              {cta.secondaryButton?.href && <ButtonLink button={cta.secondaryButton} variant="secondary" size="lg" className="w-full sm:w-auto" />}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
