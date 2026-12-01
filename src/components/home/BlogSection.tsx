import Link from "next/link";
import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ButtonLink } from "@/components/site/ButtonLink";
import { StatusTag } from "@/components/site/StatusTag";
import { SanityImage } from "@/components/ui/SanityImage";
import { formatDate } from "@/lib/utils";
import type { BlogPost, LinkButton } from "@/types";

interface BlogSectionProps {
  title?: string;
  subtitle?: string;
  /** Link to /blog; rendered only when its label comes from Sanity. */
  allPostsButton?: LinkButton;
  posts?: BlogPost[];
}

export function BlogSection({ title, subtitle, allPostsButton, posts = [] }: BlogSectionProps) {
  const visible = posts.slice(0, 3);
  if (!title || visible.length === 0) return null;

  return (
    <Section id="blog" background="raised">
      <SectionHeader title={title} lead={subtitle}>
        {allPostsButton && <ButtonLink button={allPostsButton} variant="secondary" size="sm" arrow className="self-start" />}
      </SectionHeader>

      {/* Tablet shows two cards side by side; a lone third card would leave an empty half row. */}
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {visible.map((post) => (
          <li key={post._id ?? post.slug.current} className="md:max-lg:[&:nth-child(3)]:hidden">
            <Link
              href={`/blog/${post.slug.current}`}
              prefetch={false}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface-2 transition-colors duration-200 hover:border-line-strong hover:bg-surface-3"
            >
              {post.mainImage?.asset && (
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-surface-3">
                  <SanityImage
                    image={post.mainImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 420px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                  />
                </div>
              )}
              <article className="flex flex-1 flex-col p-6">
                {(post.category || post.publishedAt) && (
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    {post.category && <StatusTag>{post.category.title}</StatusTag>}
                    {post.publishedAt && (
                      <time dateTime={post.publishedAt} className="font-mono text-xs text-fg-faint">
                        {formatDate(post.publishedAt)}
                      </time>
                    )}
                  </div>
                )}
                <h3 className="mt-4 line-clamp-2 text-lg leading-snug font-semibold tracking-[-0.015em]">{post.title}</h3>
                {post.excerpt && <p className="mt-2.5 line-clamp-3 text-[15px] leading-relaxed text-fg-muted">{post.excerpt}</p>}
                <span
                  aria-hidden
                  className="mt-auto self-end pt-6 font-mono text-fg-faint transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:text-fg"
                >
                  →
                </span>
              </article>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
