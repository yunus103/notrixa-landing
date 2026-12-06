import { Metadata } from "next";
import { notFound } from "next/navigation";
import { cachedFetch } from "@/sanity/lib/client";
import { serviceBySlugQuery, serviceSlugsQuery } from "@/sanity/lib/queries";
import { buildMetadata, portableTextToPlainText } from "@/lib/seo";
import { RichText } from "@/components/ui/RichText";
import { SanityImage } from "@/components/ui/SanityImage";
import { Container } from "@/components/site/Container";
import Link from "next/link";

import { Service } from "@/types";
import { JsonLd, serviceJsonLd } from "@/components/seo/JsonLd";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const services = await cachedFetch<Array<{ slug: string }>>(serviceSlugsQuery, {}, { next: { tags: ["service:list"] } });
  return (services || []).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = await cachedFetch<Service | null>(serviceBySlugQuery, { slug }, { next: { tags: [`service:detail:${slug}`] } });
  if (!service) return {};
  return buildMetadata({
    title: service.title,
    description: portableTextToPlainText(service.body),
    canonicalPath: `/hizmetler/${slug}`,
    pageSeo: service.seo,
  });
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = await cachedFetch<Service | null>(
    serviceBySlugQuery,
    { slug },
    { next: { tags: [`service:detail:${slug}`] } }
  );

  if (!service) notFound();

  return (
    <>
      <JsonLd data={serviceJsonLd(service)} />
      <Container className="py-[clamp(40px,6vw,96px)]">
        <article className="mx-auto max-w-3xl break-words">
          <Link
            href="/hizmetler"
            prefetch={false}
            className="mb-8 inline-flex min-h-11 items-center rounded-sm text-[15px] font-semibold text-fg underline decoration-transparent decoration-2 underline-offset-4 hover:decoration-current"
          >
            ← Hizmetlere Dön
          </Link>
          <h1 className="type-h2 mb-8 text-fg">{service.title}</h1>

          {service.mainImage && (
            <div className="relative mb-12 h-64 overflow-hidden rounded-lg border border-line bg-surface-2 md:h-96">
              <SanityImage image={service.mainImage} fill sizes="(max-width: 768px) 100vw, 800px" className="object-cover" priority />
            </div>
          )}

          <RichText value={service.body} />
        </article>
      </Container>
    </>
  );
}
