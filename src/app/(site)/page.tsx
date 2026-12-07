import { Metadata } from "next";
import { cachedFetch } from "@/sanity/lib/client";
import { blogFallbackQuery, homePageQuery } from "@/sanity/lib/queries";
import { buildMetadata, getLayoutData } from "@/lib/seo";
import { JsonLd, homeServiceJsonLd } from "@/components/seo/JsonLd";
import { HeroSection } from "@/components/home/HeroSection";
import { StatsSection } from "@/components/home/StatsSection";
import { ReturnCostSection } from "@/components/home/ReturnCostSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PanelSection } from "@/components/home/PanelSection";
import { SetupSection } from "@/components/home/SetupSection";
import { ComparisonSection } from "@/components/home/ComparisonSection";
import { ReferencesSection } from "@/components/home/ReferencesSection";
import { SecuritySection } from "@/components/home/SecuritySection";
import { PricingSection } from "@/components/home/PricingSection";
import { FaqSection } from "@/components/home/FaqSection";
import { FinalCtaSection } from "@/components/home/FinalCtaSection";
import { BlogSection } from "@/components/home/BlogSection";
import { scenarios } from "@/content/scenarios";
import type { BlogPost, HomePage as HomePageType } from "@/types";

async function getHomePage() {
  return cachedFetch<HomePageType>(homePageQuery, {}, { next: { tags: ["home", "home:featured"] } });
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await getHomePage();
  return buildMetadata({ canonicalPath: "/", pageSeo: data?.seo });
}

export default async function HomePage() {
  const [data, { settings }] = await Promise.all([getHomePage(), getLayoutData()]);
  const { stats, problem, howItWorks, panel, setup, comparison, references, security, pricing, faq, finalCta, blog } = data ?? {};

  // Hand-picked posts win; otherwise the latest 3, fetched only when the section is on.
  const blogPosts = !blog?.enabled
    ? []
    : blog.featuredPosts?.length
      ? blog.featuredPosts
      : await cachedFetch<BlogPost[]>(blogFallbackQuery, {}, { next: { tags: ["blog:list"] } });

  const visibleStats = stats?.enabled ? stats : undefined;

  return (
    <>
      <JsonLd data={homeServiceJsonLd(settings, pricing, data?.seo?.metaDescription || settings?.defaultSeo?.metaDescription)} />
      <HeroSection hero={data?.hero} integrations={setup?.integrations} soonLabel={setup?.soonLabel} />
      {problem?.enabled && <ReturnCostSection data={problem} />}
      {/* Ink stats strip sits between the calculator and the story: never two light bands in a row. */}
      {visibleStats && <StatsSection stats={visibleStats} />}
      {howItWorks?.enabled && <HowItWorks data={howItWorks} scenarios={scenarios} />}
      {panel?.enabled && <PanelSection data={panel} />}
      {setup?.enabled && <SetupSection data={setup} />}
      {comparison?.enabled && <ComparisonSection data={comparison} />}
      {references?.enabled && <ReferencesSection data={references} />}
      {security?.enabled && <SecuritySection data={security} />}
      {pricing?.enabled && <PricingSection data={pricing} />}
      {faq?.enabled && <FaqSection data={faq} />}
      {finalCta?.enabled && <FinalCtaSection data={finalCta} />}
      {blog?.enabled && blogPosts.length > 0 && <BlogSection title={blog.title} subtitle={blog.intro} allPostsButton={blog.allPostsButton} posts={blogPosts} />}
    </>
  );
}
