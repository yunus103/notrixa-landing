import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { buttonStyles } from "@/components/site/ButtonLink";
import { SanityImage } from "@/components/ui/SanityImage";
import Link from "next/link";
import { Project } from "@/types";

interface ProjectsSectionProps {
  title?: string;
  subtitle?: string;
  projects?: Project[];
}

export function ProjectsSection({ title, subtitle, projects = [] }: ProjectsSectionProps) {
  const displayTitle = title || "Öne Çıkan Projelerimiz";
  const displaySubtitle = subtitle || "Başarıyla tamamladığımız güncel projeler.";

  return (
    <Section>
      <SectionHeader title={displayTitle} lead={displaySubtitle} />

      {projects.length > 0 ? (
        <div className="flex flex-col gap-12">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 3).map((project: Project) => (
              <Link
                key={project.slug?.current}
                href={`/projeler/${project.slug?.current}`}
                prefetch={false}
                className="group block rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
              >
                <article className="flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface-2 transition-colors duration-150 group-hover:border-fg">
                  {project.mainImage && (
                    <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-surface-3">
                      <SanityImage image={project.mainImage} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-between gap-6 p-5 sm:p-6">
                    <h3 className="type-h3 line-clamp-2 text-fg">{project.title}</h3>
                    <span className="flex items-center text-[15px] font-semibold text-fg underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-current">
                      Projeyi İncele
                      <span aria-hidden className="ml-1.5">→</span>
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>

          <div>
            <Link href="/projeler" prefetch={false} className={buttonStyles({ variant: "secondary", size: "lg" })}>
              Tüm Projeleri Gör
            </Link>
          </div>
        </div>
      ) : (
        <p className="py-12 text-fg-muted">Henüz öne çıkarılmış bir proje bulunmuyor.</p>
      )}
    </Section>
  );
}
