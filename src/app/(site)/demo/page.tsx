import type { Metadata } from "next";
import { cachedFetch } from "@/sanity/lib/client";
import { demoPageQuery } from "@/sanity/lib/queries";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/site/Container";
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
    // One yellow band for the whole page: the form is a white label with a hard shadow, the proof column an ink panel.
    // Contact (/iletisim) is the calm counterpart: yellow header, form on the ink band below.
    <section className="band-signal overflow-x-clip bg-bg text-fg">
      {/* Mobile order: heading, form, proof panel. Desktop: heading over the form on the left, proof panel on the right. */}
      <Container className="grid gap-10 pt-[clamp(28px,4.5vw,56px)] pb-[clamp(72px,10vw,140px)] lg:grid-cols-[minmax(0,1.12fr)_minmax(0,0.88fr)] lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-10 xl:gap-x-16">
        <div className="lg:col-start-1 lg:row-start-1">
          <Breadcrumbs className="mb-[clamp(28px,4vw,48px)]" />
          <h1 id="demo-title" className="type-h1 max-w-[16ch] text-fg">
            {data.title}
          </h1>
          {data.intro && <p className="type-lead mt-6 max-w-[52ch] text-fg-muted">{data.intro}</p>}
        </div>

        {data.form && (
          <div className="band-label rounded-[4px] border-[1.5px] border-ink bg-bg p-5 text-fg shadow-[8px_8px_0_0_var(--ink)] sm:p-8 lg:col-start-1 lg:row-start-2 lg:self-start xl:p-10">
            <DemoForm labels={data.form} labelledBy="demo-title" responseNote={data.responseNote} />
          </div>
        )}

        <div className="band-ink flex flex-col divide-y-[1.5px] divide-dashed divide-line-strong rounded-lg bg-bg text-fg lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
          {data.calcCard && <CalcCard labels={data.calcCard} />}
          <OrderFlow title={data.flowTitle} />
          {hasPreview && <DemoPreview title={data.previewTitle} items={data.previewItems ?? []} />}
        </div>
      </Container>
    </section>
  );
}
