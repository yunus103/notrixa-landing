import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { buttonStyles } from "@/components/site/ButtonLink";
import { SanityImage } from "@/components/ui/SanityImage";
import Link from "next/link";
import { Service } from "@/types";

interface ServicesSectionProps {
  title?: string;
  subtitle?: string;
  services?: Service[];
}

export function ServicesSection({ title, subtitle, services = [] }: ServicesSectionProps) {
  const displayTitle = title || "Hizmetlerimiz";
  const displaySubtitle = subtitle || "Size en uygun profesyonel çözümlerimiz.";

  return (
    <Section background="raised">
      <SectionHeader title={displayTitle} lead={displaySubtitle} />

      {services.length > 0 ? (
        <div className="flex flex-col gap-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.slice(0, 3).map((service: Service) => (
              <Link
                key={service.slug?.current}
                href={`/hizmetler/${service.slug?.current}`}
                prefetch={false}
                className="group block rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
              >
                <article className="flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface-2 transition-colors duration-150 group-hover:border-fg">
                  {service.mainImage && (
                    <div className="relative aspect-video overflow-hidden border-b border-line bg-surface-3">
                      <SanityImage image={service.mainImage} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-between gap-6 p-5 sm:p-6">
                    <h3 className="type-h3 line-clamp-2 text-fg">{service.title}</h3>
                    <span className="flex items-center text-[15px] font-semibold text-fg underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-current">
                      Detayları Gör
                      <span aria-hidden className="ml-1.5">→</span>
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          <div>
            <Link href="/hizmetler" prefetch={false} className={buttonStyles({ variant: "secondary", size: "lg" })}>
              Tüm Hizmetleri Gör
            </Link>
          </div>
        </div>
      ) : (
        <p className="py-12 text-fg-muted">Henüz öne çıkarılmış bir hizmet bulunmuyor.</p>
      )}
    </Section>
  );
}
