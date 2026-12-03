import Link from "next/link";
import { SanityImage } from "@/components/ui/SanityImage";
import { BlogMeta } from "@/components/blog/BlogMeta";
import { NotrixaStamp } from "@/components/site/NotrixaStamp";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/types";

interface BlogCardProps {
  post: BlogPost;
  /** Featured: wide two-column card for the newest post. */
  featured?: boolean;
  readingTimeSuffix?: string;
  headingLevel?: "h2" | "h3";
  /** Above-the-fold cover image. */
  priority?: boolean;
}

// Shown when a post has no cover: the logo stamp and the category on a plain surface.
function CoverFallback({ category, large }: { category?: string; large?: boolean }) {
  return (
    <div aria-hidden className="absolute inset-0 flex items-end bg-surface-2 p-5 sm:p-6">
      <div className="flex items-center gap-2.5">
        <NotrixaStamp size={large ? 32 : 24} />
        {category && <span className={cn("font-medium text-fg-muted", large ? "text-base" : "text-sm")}>{category}</span>}
      </div>
    </div>
  );
}

export function BlogCard({ post, featured, readingTimeSuffix, headingLevel: Heading = "h2", priority }: BlogCardProps) {
  const href = `/blog/${post.slug?.current}`;

  return (
    <article
      className={cn(
        "relative flex h-full flex-col overflow-hidden rounded-lg border border-line bg-surface-2 transition-colors duration-150",
        "hover:border-line-strong has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-3 has-[a:focus-visible]:outline-accent",
        featured && "md:grid md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
      )}
    >
      <div className={cn("relative overflow-hidden border-b border-line bg-surface-3", featured ? "aspect-[16/8] sm:aspect-[16/10] md:aspect-auto md:min-h-[360px] md:border-r md:border-b-0" : "aspect-[16/8] sm:aspect-[16/10]")}>
        {post.mainImage?.asset ? (
          <SanityImage
            image={post.mainImage}
            fill
            priority={priority}
            sizes={featured ? "(max-width: 768px) 100vw, 60vw" : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px"}
            className="object-cover"
          />
        ) : (
          <CoverFallback category={post.category?.title} large={featured} />
        )}
      </div>

      <div className={cn("flex flex-1 flex-col gap-3 p-5 sm:p-6", featured && "md:justify-center md:gap-4 md:p-10 lg:p-12")}>
        <BlogMeta post={post} readingTimeSuffix={readingTimeSuffix} />
        <Heading
          className={cn(
            "font-semibold tracking-[-0.022em] text-balance text-fg",
            featured ? "text-[clamp(22px,2.4vw,32px)] leading-[1.12]" : "text-lg leading-snug sm:text-[19px]"
          )}
        >
          {/* Stretched link: the whole card is clickable, the accessible name stays the title. */}
          <Link href={href} prefetch={false} className="outline-none after:absolute after:inset-0 after:content-['']">
            {post.title}
          </Link>
        </Heading>
        {post.excerpt && (
          <p className={cn("leading-relaxed text-fg-muted", featured ? "line-clamp-4 text-base sm:text-[17px]" : "line-clamp-3 text-[15px]")}>{post.excerpt}</p>
        )}
      </div>
    </article>
  );
}
