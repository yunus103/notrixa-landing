import type { Metadata } from "next";
import { cachedFetch } from "@/sanity/lib/client";
import { demoPageQuery } from "@/sanity/lib/queries";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/site/Container";
import { Card } from "@/components/site/Card";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { DemoForm } from "@/components/forms/DemoForm";
import { CalcCard } from "@/components/demo/CalcCard";
import { OrderFlow } from "@/components/demo/OrderFlow";
import { DemoPreview } from "@/components/demo/DemoPreview";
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
  const hasPreview = Boolean(data.previewItems?.length);

  return (
    <div className="relative bg-spot">
      {/* Mobile order: heading, form, persuasion column. Desktop: heading over the form on the left, persuasion column on the right. */}
      <Container className="grid gap-10 pt-[clamp(32px,5vw,72px)] pb-[clamp(72px,10vw,140px)] lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-8 xl:gap-x-16">
        <div className="flex flex-col gap-5 lg:col-start-1 lg:row-start-1">
          <Breadcrumbs className="mb-1" />
          <h1 id="demo-title" className="text-chrome max-w-[16ch] pb-1 text-[clamp(34px,4.6vw,56px)] leading-[1.04] font-semibold tracking-[-0.035em]">
            {data.title}
          </h1>
          {data.intro && <p className="max-w-[52ch] text-base leading-relaxed text-fg-muted sm:text-[17px]">{data.intro}</p>}
        </div>

        {data.form && (
          <Card className="p-5 shadow-window sm:p-8 lg:col-start-1 lg:row-start-2 lg:self-start xl:p-10">
            <DemoForm labels={data.form} labelledBy="demo-title" responseNote={data.responseNote} />
          </Card>
        )}

        <div className="flex flex-col gap-5 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
          {data.calcCard && <CalcCard labels={data.calcCard} />}
          <OrderFlow title={data.flowTitle} />
          {hasPreview && <DemoPreview title={data.previewTitle} items={data.previewItems ?? []} />}
        </div>
      </Container>
    </div>
  );
}
