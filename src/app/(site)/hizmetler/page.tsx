import { Metadata } from "next";
import { cachedFetch } from "@/sanity/lib/client";
import { servicesPageQuery, serviceListQuery } from "@/sanity/lib/queries";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/site/Section";
import { buttonStyles } from "@/components/site/ButtonLink";
import { SanityImage } from "@/components/ui/SanityImage";
import Link from "next/link";
import { ServicesPage as ServicesPageType, Service } from "@/types";

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await cachedFetch<ServicesPageType>(servicesPageQuery, {}, { next: { tags: ["servicesPage"] } });
  return buildMetadata({
    title: pageData?.heroTitle || pageData?.pageTitle || "Hizmetlerimiz",
    canonicalPath: "/hizmetler",
    pageSeo: pageData?.seo,
  });
}

export default async function ServicesHubPage() {
  const [services, pageData] = await Promise.all([
    cachedFetch<Service[]>(serviceListQuery, {}, { next: { tags: ["service:list"] } }),
    cachedFetch<ServicesPageType>(servicesPageQuery, {}, { next: { tags: ["servicesPage"] } }),
  ]);

  return (
    <>
      <PageHero
        title={pageData?.heroTitle || pageData?.pageTitle || "Hizmetlerimiz"}
        subtitle={pageData?.heroSubtitle || pageData?.pageSubtitle || "Size özel sunduğumuz profesyonel çözümler."}
        backgroundImage={pageData?.heroImage}
      />

      <Section>
        {services && services.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service: Service) => (
              <Link
                key={service.slug?.current}
                href={`/hizmetler/${service.slug?.current}`}
                prefetch={false}
                className="group block rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
              >
                <article className="flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface-2 transition-colors duration-150 group-hover:border-fg">
                  {service.mainImage && (
                    <div className="relative aspect-video overflow-hidden border-b border-line bg-surface-3">
                      <SanityImage image={service.mainImage} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-between gap-6 p-5 sm:p-6">
                    <h2 className="type-h3 line-clamp-2 text-fg">{service.title}</h2>
                    <span className="flex items-center text-[15px] font-semibold text-fg underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-current">
                      Detayları İncele
                      <span aria-hidden className="ml-1.5">→</span>
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-fg-muted">Henüz eklenmiş bir hizmet bulunmuyor.</p>
        )}

        {pageData?.ctaLabel && pageData?.ctaLink && (
          <div className="mt-16 flex flex-col items-start gap-6 border-t-2 border-fg pt-8 md:mt-24 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[56ch]">
              <h2 className="type-h2 text-fg">Daha Fazla Bilgi mi İstiyorsunuz?</h2>
              <p className="type-lead mt-4 text-fg-muted">Size en uygun çözümü bulmak ve profesyonel destek almak için bizimle hemen iletişime geçin.</p>
            </div>
            <Link href={pageData.ctaLink} prefetch={false} className={buttonStyles({ size: "lg" })}>
              {pageData.ctaLabel}
            </Link>
          </div>
        )}
      </Section>
    </>
  );
}
