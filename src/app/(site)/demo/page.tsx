import { Metadata } from "next";
import { cachedFetch } from "@/sanity/lib/client";
import { demoPageQuery } from "@/sanity/lib/queries";
import { buildMetadata } from "@/lib/seo";
import { DemoPage as DemoPageType } from "@/types";

async function getDemoPage() {
  return cachedFetch<DemoPageType>(demoPageQuery, {}, { next: { tags: ["demo"] } });
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getDemoPage();
  return buildMetadata({ title: data?.title, description: data?.intro, canonicalPath: "/demo", pageSeo: data?.seo });
}

// Temporary scaffold: the demo request form is built in the production phase.
export default async function DemoPage() {
  const data = await getDemoPage();

  return (
    <div className="px-6 py-16 md:px-14">
      <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">{data?.title}</h1>
      <p className="mt-6 max-w-[56ch] text-lg text-ink-2">{data?.intro}</p>
      {data?.points && data.points.length > 0 && (
        <>
          <h2 className="mt-12 text-xl font-semibold">{data.pointsTitle}</h2>
          <ul className="mt-4 space-y-2 text-ink-2">
            {data.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
