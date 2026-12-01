import { Metadata } from "next";
import { cachedFetch } from "@/sanity/lib/client";
import { homePageQuery } from "@/sanity/lib/queries";
import { buildMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/home/HeroSection";
import { StatsStrip } from "@/components/home/StatsStrip";
import { HowItWorks } from "@/components/home/HowItWorks";
import { scenarios } from "@/content/scenarios";
import { HomePage as HomePageType } from "@/types";

async function getHomePage() {
  return cachedFetch<HomePageType>(homePageQuery, {}, { next: { tags: ["home", "home:featured"] } });
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getHomePage();
  return buildMetadata({ canonicalPath: "/", pageSeo: data?.seo });
}

// Temporary scaffold: proves the data layer end to end. Each section is
// replaced by its designed component in the prototype phase.
export default async function HomePage() {
  const data = await getHomePage();

  const stageNames = data?.howItWorks?.stages?.map((stage) => stage.title) ?? [];

  const sections = [
    { id: "sorun", data: data?.problem },
    { id: "panel", data: data?.panel },
    { id: "entegrasyonlar", data: data?.setup },
    { id: "referanslar", data: data?.references },
    { id: "guvenlik", data: data?.security },
    { id: "fiyatlandirma", data: data?.pricing },
    { id: "sss", data: data?.faq },
    { id: "iletisime-gecin", data: data?.finalCta },
    { id: "blog", data: data?.blog },
  ].filter((section) => section.data?.enabled);

  return (
    <>
      <HeroSection hero={data?.hero} integrations={data?.setup?.integrations} scenario={scenarios[0]} stageNames={stageNames} />
      <StatsStrip stats={data?.stats} />
      <HowItWorks data={data?.howItWorks} scenarios={scenarios} />
      <div className="divide-y divide-rule px-6 md:px-14">
        {sections.map((section) => (
          <section key={section.id} id={section.id} className="py-6">
            <h2 className="text-2xl font-semibold">{section.data?.title}</h2>
            {section.data?.intro && <p className="mt-2 max-w-[60ch] text-ink-2">{section.data.intro}</p>}
          </section>
        ))}
      </div>
    </>
  );
}
