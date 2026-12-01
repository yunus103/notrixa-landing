import Link from "next/link";
import { SanityImage } from "@/components/ui/SanityImage";
import { BlogMeta } from "@/components/blog/BlogMeta";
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

// Shown when a post has no cover: the brand mark on a faint grid, with the category as a caption.
function CoverFallback({ category, large }: { category?: string; large?: boolean }) {
  return (
    <div aria-hidden className="absolute inset-0 grid place-items-center bg-spot">
      <div className="absolute inset-0 bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-size-[32px_32px] bg-position-[center] [mask-image:radial-gradient(65%_75%_at_50%_45%,#000_15%,transparent_80%)]" />
      <div className="relative flex flex-col items-center gap-3">
        <span
          className={cn(
            "grid place-items-center bg-[linear-gradient(145deg,#2a2f38,#0c0e12)] shadow-[inset_0_1px_0_rgba(255,255,255,0.15),0_0_0_1px_rgba(255,255,255,0.08),0_18px_40px_-16px_rgba(61,109,255,0.45)]",
            large ? "size-16 rounded-2xl" : "size-12 rounded-xl"
          )}
        >
          <span className={cn("text-chrome font-bold", large ? "text-3xl" : "text-2xl")}>N</span>
        </span>
        {category && <span className="font-mono text-xs text-fg-faint">{category}</span>}
      </div>
    </div>
  );
}

export function BlogCard({ post, featured, readingTimeSuffix, headingLevel: Heading = "h2", priority }: BlogCardProps) {
  const href = `/blog/${post.slug?.current}`;

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface-1 transition-colors duration-200",
        "hover:border-line-strong hover:bg-surface-2 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-3 has-[a:focus-visible]:outline-accent",
        featured && "md:grid md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
      )}
    >
      <div className={cn("relative overflow-hidden border-b border-line bg-surface-2", featured ? "aspect-[16/10] md:aspect-auto md:min-h-[360px] md:border-r md:border-b-0" : "aspect-[16/10]")}>
        {post.mainImage?.asset ? (
          <SanityImage
            image={post.mainImage}
            fill
            priority={priority}
            sizes={featured ? "(max-width: 768px) 100vw, 60vw" : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 420px"}
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        ) : (
          <CoverFallback category={post.category?.title} large={featured} />
        )}
      </div>

      <div className={cn("flex flex-1 flex-col gap-3 p-5 sm:p-6", featured && "md:justify-center md:gap-4 md:p-10 lg:p-12")}>
        <BlogMeta post={post} readingTimeSuffix={readingTimeSuffix} />
        <Heading
          className={cn(
            "font-semibold tracking-[-0.02em] text-balance text-fg",
            featured ? "text-[clamp(22px,2.4vw,34px)] leading-[1.12] tracking-[-0.03em]" : "text-lg leading-snug sm:text-[19px]"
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
