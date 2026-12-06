import { Metadata } from "next";
import { notFound } from "next/navigation";
import { cachedFetch } from "@/sanity/lib/client";
import { projectBySlugQuery, projectSlugsQuery } from "@/sanity/lib/queries";
import { buildMetadata, portableTextToPlainText } from "@/lib/seo";
import { RichText } from "@/components/ui/RichText";
import { SanityImage } from "@/components/ui/SanityImage";
import { Container } from "@/components/site/Container";
import Link from "next/link";

import { Project } from "@/types";
import { JsonLd, projectJsonLd } from "@/components/seo/JsonLd";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const projects = await cachedFetch<Array<{ slug: string }>>(projectSlugsQuery, {}, { next: { tags: ["project:list"] } });
  return (projects || []).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await cachedFetch<Project | null>(projectBySlugQuery, { slug }, { next: { tags: [`project:detail:${slug}`] } });
  if (!project) return {};
  return buildMetadata({
    title: project.title,
    description: portableTextToPlainText(project.body),
    canonicalPath: `/projeler/${slug}`,
    pageSeo: project.seo,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await cachedFetch<Project | null>(
    projectBySlugQuery,
    { slug },
    { next: { tags: [`project:detail:${slug}`] } }
  );

  if (!project) notFound();

  return (
    <>
      <JsonLd data={projectJsonLd(project)} />
      <Container className="py-[clamp(40px,6vw,96px)]">
        <article className="mx-auto max-w-3xl break-words">
          <Link
            href="/projeler"
            prefetch={false}
            className="mb-8 inline-flex min-h-11 items-center rounded-sm text-[15px] font-semibold text-fg underline decoration-transparent decoration-2 underline-offset-4 hover:decoration-current"
          >
            ← Projelere Dön
          </Link>
          <h1 className="type-h2 mb-8 text-fg">{project.title}</h1>

          {project.mainImage && (
            <div className="relative mb-12 h-64 overflow-hidden rounded-lg border border-line bg-surface-2 md:h-96">
              <SanityImage image={project.mainImage} fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" priority />
            </div>
          )}

          <RichText value={project.body} />
        </article>
      </Container>
    </>
  );
}
