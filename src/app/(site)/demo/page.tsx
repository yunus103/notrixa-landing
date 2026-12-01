import type { Metadata } from "next";
import { Check } from "lucide-react";
import { cachedFetch } from "@/sanity/lib/client";
import { demoPageQuery } from "@/sanity/lib/queries";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { Container } from "@/components/site/Container";
import { Card } from "@/components/site/Card";
import { DemoForm } from "@/components/forms/DemoForm";
import type { DemoPage as DemoPageType } from "@/types";

async function getDemoPage() {
  return cachedFetch<DemoPageType>(demoPageQuery, {}, { next: { tags: ["demo"] } });
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getDemoPage();
  return buildMetadata({ title: data?.title, description: data?.intro, canonicalPath: "/demo", pageSeo: data?.seo });
}

export default async function DemoPage() {
  const data = await getDemoPage();
  if (!data) return null;
  const { steps, points } = data;

  return (
    <div className="relative bg-spot">
      {/* Mobile order: heading, form, then details. Desktop: heading and details left, form right. */}
      <Container className="grid gap-10 pt-[clamp(40px,7vw,96px)] pb-[clamp(72px,10vw,140px)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-10 xl:gap-x-24">
        <div className="flex flex-col gap-5 lg:col-start-1 lg:row-start-1">
          <h1 id="demo-title" className="text-chrome max-w-[14ch] pb-1 text-[clamp(36px,5vw,60px)] leading-[1.04] font-semibold tracking-[-0.035em]">
            {data.title}
          </h1>
          {data.intro && <p className="max-w-[46ch] text-base leading-relaxed text-fg-muted sm:text-[17px]">{data.intro}</p>}
        </div>

        {data.form && (
          <Card className="p-5 shadow-window sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start lg:p-10">
            <DemoForm labels={data.form} labelledBy="demo-title" />
          </Card>
        )}

        <div className="flex flex-col gap-10 lg:col-start-1 lg:row-start-2">

          {steps && steps.length > 0 && (
            <section aria-labelledby="demo-steps" className="flex flex-col gap-5">
              <h2 id="demo-steps" className="text-base font-semibold">
                {data.stepsTitle}
              </h2>
              <ol className="flex flex-col">
                {steps.map((step, i) => {
                  const last = i === steps.length - 1;
                  return (
                    <li key={step._key} className="relative grid grid-cols-[32px_minmax(0,1fr)] gap-4">
                      {!last && <span aria-hidden className="absolute top-9 bottom-1 left-4 w-px bg-line-strong" />}
                      <span
                        aria-hidden
                        className={cn(
                          "grid size-8 place-items-center rounded-full border font-mono text-[13px]",
                          i === 0 ? "border-accent/60 bg-accent-soft text-[#7fa2ff]" : "border-line-strong bg-surface-2 text-fg-muted"
                        )}
                      >
                        {i + 1}
                      </span>
                      <div className={cn("flex flex-col gap-1 pt-1", !last && "pb-7")}>
                        <h3 className="text-[15px] font-medium text-fg">{step.title}</h3>
                        {step.description && <p className="max-w-[44ch] text-sm leading-relaxed text-fg-muted">{step.description}</p>}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          )}

          {points && points.length > 0 && (
            <section aria-labelledby="demo-points" className="flex flex-col gap-4 border-t border-line pt-8">
              <h2 id="demo-points" className="text-base font-semibold">
                {data.pointsTitle}
              </h2>
              <ul className="flex flex-col gap-3">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-fg-muted">
                    <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-ok" />
                    {point}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </Container>
    </div>
  );
}
