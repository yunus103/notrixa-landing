import { Metadata } from "next";
import { cachedFetch } from "@/sanity/lib/client";
import { projectsPageQuery, projectListQuery } from "@/sanity/lib/queries";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { Section } from "@/components/site/Section";
import { buttonStyles } from "@/components/site/ButtonLink";
import { SanityImage } from "@/components/ui/SanityImage";
import Link from "next/link";
import { ProjectsPage as ProjectsPageType, Project } from "@/types";

export async function generateMetadata(): Promise<Metadata> {
  const pageData = await cachedFetch<ProjectsPageType>(projectsPageQuery, {}, { next: { tags: ["projectsPage"] } });
  return buildMetadata({
    title: pageData?.heroTitle || pageData?.pageTitle || "Projelerimiz",
    canonicalPath: "/projeler",
    pageSeo: pageData?.seo,
  });
}

export default async function ProjectsHubPage() {
  const [projects, pageData] = await Promise.all([
    cachedFetch<Project[]>(projectListQuery, {}, { next: { tags: ["project:list"] } }),
    cachedFetch<ProjectsPageType>(projectsPageQuery, {}, { next: { tags: ["projectsPage"] } }),
  ]);

  return (
    <>
      <PageHero
        title={pageData?.heroTitle || pageData?.pageTitle || "Projelerimiz"}
        subtitle={pageData?.heroSubtitle || pageData?.pageSubtitle || "Bugüne kadar başarıyla tamamladığımız çalışmalar."}
        backgroundImage={pageData?.heroImage}
      />

      <Section>
        {projects && projects.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project: Project) => (
              <Link
                key={project.slug?.current}
                href={`/projeler/${project.slug?.current}`}
                prefetch={false}
                className="group block rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-ring"
              >
                <article className="flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface-2 transition-colors duration-150 group-hover:border-fg">
                  {project.mainImage && (
                    <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-surface-3">
                      <SanityImage image={project.mainImage} fill sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover" />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col justify-between gap-6 p-5 sm:p-6">
                    <h2 className="type-h3 line-clamp-2 text-fg">{project.title}</h2>
                    <span className="flex items-center text-[15px] font-semibold text-fg underline decoration-transparent decoration-2 underline-offset-4 group-hover:decoration-current">
                      Projeyi İncele
                      <span aria-hidden className="ml-1.5">→</span>
                    </span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        ) : (
          <p className="py-16 text-center text-fg-muted">Henüz eklenmiş bir proje bulunmuyor.</p>
        )}

        {pageData?.ctaLabel && pageData?.ctaLink && (
          <div className="mt-16 flex flex-col items-start gap-6 border-t-2 border-fg pt-8 md:mt-24 md:flex-row md:items-end md:justify-between">
            <div className="max-w-[56ch]">
              <h2 className="type-h2 text-fg">Bir Projeniz mi Var?</h2>
              <p className="type-lead mt-4 text-fg-muted">Hayalinizdeki projeyi birlikte gerçeğe dönüştürelim. Uzman ekibimizle konuşmak için hemen iletişime geçin.</p>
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
