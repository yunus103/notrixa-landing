import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cachedFetch } from "@/sanity/lib/client";
import { legalListQuery, legalPageBySlugQuery, legalSlugsQuery } from "@/sanity/lib/queries";
import { buildMetadata, getLayoutData } from "@/lib/seo";
import { RichText } from "@/components/ui/RichText";
import { PageHero } from "@/components/layout/PageHero";
import { Container } from "@/components/site/Container";
import type { LegalPage } from "@/types";

// Root-level dynamic segment: static routes (/blog, /demo, /studio, ...) always win,
// so this only serves legal documents and 404s for any other slug.
type Props = { params: Promise<{ slug: string }> };

const column = "mx-auto max-w-[52rem] 2xl:max-w-[58rem]";

const fetchPage = (slug: string) =>
  cachedFetch<LegalPage | null>(legalPageBySlugQuery, { slug }, { next: { tags: [`legal:detail:${slug}`] } });

const formatDate = (value: string) =>
  new Date(`${value}T00:00:00`).toLocaleDateString("tr-TR", { day: "2-digit", month: "long", year: "numeric" });

export async function generateStaticParams() {
  const pages = await cachedFetch<Array<{ slug: string }>>(legalSlugsQuery, {}, { next: { tags: ["legal:list"] } });
  return (pages || []).map((page) => ({ slug: page.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = await fetchPage(slug);
  if (!page) notFound();
  return buildMetadata({ title: page.title, description: page.summary, canonicalPath: `/${slug}`, pageSeo: page.seo });
}

export default async function LegalDocumentPage({ params }: Props) {
  const { slug } = await params;
  const [page, list, layoutData] = await Promise.all([
    fetchPage(slug),
    cachedFetch<Array<{ title: string; slug: string }>>(legalListQuery, {}, { next: { tags: ["legal:list"] } }),
    getLayoutData(),
  ]);

  if (!page) notFound();

  const labels = layoutData?.settings?.legalLabels;
  const others = (list || []).filter((item) => item.slug !== slug);

  return (
    <article>
      <PageHero
        title={page.title}
        subtitle={page.summary}
        compact
        contentClassName={column}
        breadcrumbs={[{ label: page.title, href: `/${slug}`, active: true }]}
      >
        {(page.version || page.updatedAt) && (
          <dl className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-fg-muted">
            {page.version && (
              <div className="flex gap-2">
                <dt>{labels?.versionLabel}</dt>
                <dd className="font-semibold text-fg">{page.version}</dd>
              </div>
            )}
            {page.updatedAt && (
              <div className="flex gap-2">
                <dt>{labels?.updatedLabel}</dt>
                <dd className="font-semibold text-fg">
                  <time dateTime={page.updatedAt}>{formatDate(page.updatedAt)}</time>
                </dd>
              </div>
            )}
          </dl>
        )}
      </PageHero>

      <Container className="pt-[clamp(32px,5vw,64px)] pb-[clamp(56px,8vw,112px)]">
        <div className={column}>
          <RichText value={page.body} />

          {others.length > 0 && (
            <nav aria-labelledby="legal-others" className="mt-16 border-t-2 border-line-strong pt-8">
              <h2 id="legal-others" className="mb-4 text-[15px] font-bold text-fg">
                {labels?.otherDocsTitle}
              </h2>
              <ul className="grid gap-x-8 sm:grid-cols-2">
                {others.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/${item.slug}`}
                      prefetch={false}
                      className="inline-flex min-h-10 items-center text-[15px] text-fg-muted underline-offset-4 transition-colors hover:text-fg hover:underline"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </div>
      </Container>
    </article>
  );
}
