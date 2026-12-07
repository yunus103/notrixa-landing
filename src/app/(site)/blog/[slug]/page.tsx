import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { cachedFetch } from "@/sanity/lib/client";
import { blogPageQuery, blogPostBySlugQuery, blogRelatedPostsQuery, blogSlugsQuery, pageCtaQuery } from "@/sanity/lib/queries";
import { buildMetadata, getLayoutData } from "@/lib/seo";
import { RichText } from "@/components/ui/RichText";
import { SanityImage } from "@/components/ui/SanityImage";
import { JsonLd, articleJsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/layout/PageHero";
import { PageCta } from "@/components/layout/PageCta";
import { BlogMeta } from "@/components/blog/BlogMeta";
import { BlogCard } from "@/components/blog/BlogCard";
import { Container } from "@/components/site/Container";
import { cn } from "@/lib/utils";
import type { BlogPage, BlogPost, FinalCtaSection } from "@/types";

type Props = { params: Promise<{ slug: string }> };

// Hero text and body share one reading column so their left edges line up.
const articleColumn = "mx-auto max-w-[52rem] 2xl:max-w-[58rem]";

export async function generateStaticParams() {
  const posts = await cachedFetch<Array<{ slug: string }>>(blogSlugsQuery, {}, { next: { tags: ["blog:list"] } });
  return (posts || []).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await cachedFetch<BlogPost | null>(
    blogPostBySlugQuery,
    { slug },
    { next: { tags: [`blog:detail:${slug}`, "blog:categories"] } }
  );
  if (!post) notFound();

  const baseSeo = await buildMetadata({
    title: post.title,
    description: post.excerpt,
    ogImage: post.mainImage,
    canonicalPath: `/blog/${slug}`,
    pageSeo: post.seo,
    article: { publishedTime: post.publishedAt, modifiedTime: post._updatedAt },
  });

  if (post.seoTags?.length) {
    baseSeo.keywords = post.seoTags;
  }

  return baseSeo;
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const [post, layoutData, pageData, cta] = await Promise.all([
    cachedFetch<BlogPost | null>(blogPostBySlugQuery, { slug }, { next: { tags: [`blog:detail:${slug}`, "blog:categories"] } }),
    getLayoutData(),
    cachedFetch<BlogPage | null>(blogPageQuery, {}, { next: { tags: ["blogPage"] } }),
    cachedFetch<FinalCtaSection | null>(pageCtaQuery, {}, { next: { tags: ["home"] } }),
  ]);

  if (!post) notFound();

  const relatedPosts = post.category?._id
    ? await cachedFetch<BlogPost[]>(
        blogRelatedPostsQuery,
        { categoryId: post.category._id, currentPostId: post._id },
        { next: { tags: [`blog:related:${post.category._id}`] } }
      )
    : [];

  const categorySlug = post.category?.slug?.current;
  const blogLabel = pageData?.heroTitle || pageData?.pageTitle || "";

  return (
    <>
      <JsonLd data={articleJsonLd(post, layoutData?.settings)} />

      <article>
        <PageHero
          title={post.title}
          subtitle={post.excerpt}
          compact
          contentClassName={articleColumn}
          breadcrumbs={[
            { label: blogLabel, href: "/blog" },
            { label: post.title, href: `/blog/${slug}`, active: true },
          ]}
        >
          <BlogMeta
            post={post}
            readingTimeSuffix={pageData?.readingTimeSuffix}
            className="text-sm text-fg-muted"
            categorySlot={
              post.category?.title && categorySlug ? (
                <Link
                  href={`/blog?category=${encodeURIComponent(categorySlug)}`}
                  prefetch={false}
                  className="inline-flex h-6 items-center rounded-sm bg-accent px-2 text-[12.5px] leading-none font-semibold text-on-accent transition-colors hover:bg-accent-hover"
                >
                  {post.category.title}
                </Link>
              ) : undefined
            }
          />
        </PageHero>

        <Container className="pt-[clamp(32px,5vw,64px)] pb-[clamp(56px,8vw,112px)]">
          {post.mainImage?.asset && (
            <div className="relative mx-auto mb-[clamp(36px,5vw,64px)] aspect-[16/9] max-w-[1120px] overflow-hidden rounded-lg bg-surface-2 border border-line">
              <SanityImage image={post.mainImage} fill sizes="(max-width: 1200px) 100vw, 1120px" className="object-cover" priority />
            </div>
          )}

          <div className={articleColumn}>
            <RichText value={post.body} />

            {(post.seoTags?.length ?? 0) > 0 && (
              <div className="mt-14 flex flex-col gap-3 border-t-2 border-line-strong pt-8">
                {pageData?.tagsLabel && <h2 className="text-[15px] font-bold tracking-normal text-fg">{pageData.tagsLabel}</h2>}
                <ul className="flex flex-wrap gap-2">
                  {post.seoTags?.map((tag) => (
                    <li key={tag} className="rounded-sm border border-line-strong px-2 py-1 text-sm text-fg-muted">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {pageData?.backLabel && (
              <Link
                href="/blog"
                prefetch={false}
                className="group mt-10 inline-flex min-h-11 items-center gap-2 rounded-md text-[15px] font-semibold text-fg-muted transition-colors hover:text-fg"
              >
                <ArrowLeft aria-hidden className="size-4 transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none" />
                {pageData.backLabel}
              </Link>
            )}
          </div>
        </Container>
      </article>

      {relatedPosts?.length > 0 && (
        <section aria-label={pageData?.relatedTitle} className="border-y border-line bg-surface-1 py-[clamp(56px,8vw,112px)]">
          <Container>
            {pageData?.relatedTitle && (
              <h2 className="type-h2 mb-[clamp(32px,4vw,56px)] max-w-[20ch] text-fg">{pageData.relatedTitle}</h2>
            )}
            {relatedPosts.length === 1 ? (
              <BlogCard post={relatedPosts[0]} featured headingLevel="h3" readingTimeSuffix={pageData?.readingTimeSuffix} />
            ) : (
              <ul className={cn("grid gap-5 sm:grid-cols-2 lg:gap-6", relatedPosts.length > 2 && "lg:grid-cols-3")}>
                {relatedPosts.map((related) => (
                  <li key={related._id ?? related.slug?.current}>
                    <BlogCard post={related} headingLevel="h3" readingTimeSuffix={pageData?.readingTimeSuffix} />
                  </li>
                ))}
              </ul>
            )}
          </Container>
        </section>
      )}

      <PageCta cta={cta} />
    </>
  );
}
