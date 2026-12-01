import { Fragment } from "react";
import { cn, formatDate } from "@/lib/utils";
import type { BlogPost } from "@/types";

interface BlogMetaProps {
  post: Pick<BlogPost, "category" | "publishedAt" | "readingMinutes">;
  readingTimeSuffix?: string;
  /** Rendered in place of the plain category name, e.g. a filter link. */
  categorySlot?: React.ReactNode;
  className?: string;
}

/** Category, date and reading time, separated by thin vertical rules. */
export function BlogMeta({ post, readingTimeSuffix, categorySlot, className }: BlogMetaProps) {
  const items: React.ReactNode[] = [];
  if (categorySlot) items.push(categorySlot);
  else if (post.category?.title) items.push(<span className="text-[#7fa2ff]">{post.category.title}</span>);
  if (post.publishedAt) items.push(<time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>);
  if (post.readingMinutes !== undefined && readingTimeSuffix) {
    items.push(<span>{`${Math.max(1, post.readingMinutes)} ${readingTimeSuffix}`}</span>);
  }
  if (items.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[13px] text-fg-faint", className)}>
      {items.map((item, i) => (
        <Fragment key={i}>
          {i > 0 && <span aria-hidden className="h-3 w-px bg-line-strong" />}
          {item}
        </Fragment>
      ))}
    </div>
  );
}
