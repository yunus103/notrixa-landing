"use client";

import { useSyncExternalStore } from "react";
import { BlogCard } from "@/components/blog/BlogCard";
import { cn } from "@/lib/utils";
import type { BlogPost, BlogCategory } from "@/types";

interface BlogFilterProps {
  posts: BlogPost[];
  categories: BlogCategory[];
  allLabel?: string;
  filterLabel?: string;
  readingTimeSuffix?: string;
}

// The selected category lives in the URL (?category=slug) so filtered views can be shared.
const CHANGE_EVENT = "blog-category-change";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("popstate", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

const readCategory = () => new URLSearchParams(window.location.search).get("category");

function selectCategory(slug: string | null) {
  const url = slug ? `/blog?category=${encodeURIComponent(slug)}` : "/blog";
  window.history.replaceState(window.history.state, "", url);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

const chipClass =
  "inline-flex h-10 items-center rounded-md border-2 px-4 text-[14.5px] font-semibold whitespace-nowrap transition-colors duration-150";

export function BlogFilter({ posts, categories, allLabel, filterLabel, readingTimeSuffix }: BlogFilterProps) {
  const current = useSyncExternalStore(subscribe, readCategory, () => null);

  // Only offer categories that actually have posts.
  const usedSlugs = new Set(posts.map((post) => post.category?.slug?.current).filter(Boolean));
  const visibleCategories = categories.filter((cat) => usedSlugs.has(cat.slug?.current));
  const active = visibleCategories.some((cat) => cat.slug.current === current) ? current : null;

  const filtered = active ? posts.filter((post) => post.category?.slug?.current === active) : posts;
  const [featured, ...rest] = filtered;
  const showFeatured = !active && featured;
  const gridPosts = showFeatured ? rest : filtered;

  const chip = (slug: string | null, label: string) => {
    const pressed = active === slug;
    return (
      <button
        key={slug ?? "all"}
        type="button"
        aria-pressed={pressed}
        onClick={() => selectCategory(slug)}
        className={cn(
          chipClass,
          // Pressed = solid accent block, like the primary button; the rest are outlines that firm up on hover.
          pressed ? "border-accent bg-accent text-on-accent" : "border-line-strong text-fg-muted hover:border-fg hover:text-fg"
        )}
      >
        {label}
      </button>
    );
  };

  return (
    <div className="flex flex-col gap-[clamp(28px,4vw,48px)]">
      {visibleCategories.length > 1 && (
        <div role="group" aria-label={filterLabel} className="flex flex-wrap gap-2">
          {allLabel && chip(null, allLabel)}
          {visibleCategories.map((cat) => chip(cat.slug.current, cat.title))}
        </div>
      )}

      {showFeatured && <BlogCard post={featured} featured readingTimeSuffix={readingTimeSuffix} priority />}

      {gridPosts.length > 0 && (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {gridPosts.map((post) => (
            <li key={post._id ?? post.slug?.current}>
              <BlogCard post={post} readingTimeSuffix={readingTimeSuffix} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
