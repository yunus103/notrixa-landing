import { Metadata } from "next";
import { cachedFetch } from "@/sanity/lib/client";
import { blogListQuery, blogCategoriesQuery, blogPageQuery } from "@/sanity/lib/queries";
import { buildMetadata } from "@/lib/seo";
import { BlogFilter } from "@/components/blog/BlogFilter";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/site/Container";
import { ButtonLink } from "@/components/site/ButtonLink";
import { BlogPage as BlogPageType, BlogPost, BlogCategory } from "@/types";

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await cachedFetch<BlogPageType>(blogPageQuery, {}, { next: { tags: ["blogPage"] } });
  return buildMetadata({
    title: pageData?.heroTitle || pageData?.pageTitle,
    description: pageData?.heroSubtitle,
    canonicalPath: "/blog",
    pageSeo: pageData?.seo,
  });
}

export default async function BlogListPage() {
  const [posts, categories, pageData] = await Promise.all([
    cachedFetch<BlogPost[]>(blogListQuery, {}, { next: { tags: ["blog:list", "blog:categories"] } }),
    cachedFetch<BlogCategory[]>(blogCategoriesQuery, {}, { next: { tags: ["blog:categories"] } }),
    cachedFetch<BlogPageType>(blogPageQuery, {}, { next: { tags: ["blogPage"] } }),
  ]);

  return (
    <>
      <PageHero
        title={pageData?.heroTitle || pageData?.pageTitle || ""}
        subtitle={pageData?.heroSubtitle || pageData?.pageSubtitle}
        backgroundImage={pageData?.heroImage}
      />

      <Container className="py-[clamp(40px,6vw,88px)]">
        {posts?.length ? (
          <BlogFilter
            posts={posts}
            categories={categories ?? []}
            allLabel={pageData?.allLabel}
            filterLabel={pageData?.filterLabel}
            readingTimeSuffix={pageData?.readingTimeSuffix}
          />
        ) : (
          <div className="flex flex-col items-start gap-5 rounded-3xl border border-line bg-surface-1 bg-accent-glow p-[clamp(28px,5vw,64px)] sm:items-center sm:text-center">
            {pageData?.emptyTitle && (
              <h2 className="text-[clamp(22px,2.4vw,30px)] leading-tight font-semibold tracking-[-0.02em] text-balance">{pageData.emptyTitle}</h2>
            )}
            {pageData?.emptyText && <p className="max-w-[52ch] leading-relaxed text-fg-muted">{pageData.emptyText}</p>}
            {pageData?.ctaLabel && pageData.ctaLink && (
              <ButtonLink button={{ label: pageData.ctaLabel, href: pageData.ctaLink }} arrow className="mt-2" />
            )}
          </div>
        )}
      </Container>
    </>
  );
}
