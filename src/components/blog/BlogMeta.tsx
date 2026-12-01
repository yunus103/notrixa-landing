import { StatusTag } from "@/components/site/StatusTag";
import { cn, formatDate } from "@/lib/utils";
import type { BlogPost } from "@/types";

interface BlogMetaProps {
  post: Pick<BlogPost, "category" | "publishedAt" | "readingMinutes">;
  readingTimeSuffix?: string;
  /** Rendered in place of the plain category name, e.g. a filter link. */
  categorySlot?: React.ReactNode;
  className?: string;
}

/** Category chip, then date and reading time as separate mono items; spacing only, no separator glyphs. */
export function BlogMeta({ post, readingTimeSuffix, categorySlot, className }: BlogMetaProps) {
  const items: React.ReactNode[] = [];
  if (categorySlot) items.push(categorySlot);
  else if (post.category?.title) items.push(<StatusTag tone="accent">{post.category.title}</StatusTag>);
  if (post.publishedAt) {
    items.push(
      <time dateTime={post.publishedAt} className="font-mono">
        {formatDate(post.publishedAt)}
      </time>
    );
  }
  if (post.readingMinutes !== undefined && readingTimeSuffix) {
    items.push(<span className="font-mono">{`${Math.max(1, post.readingMinutes)} ${readingTimeSuffix}`}</span>);
  }
  if (items.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-fg-faint", className)}>
      {items.map((item, i) => (
        <span key={i} className="inline-flex">
          {item}
        </span>
      ))}
    </div>
  );
}
