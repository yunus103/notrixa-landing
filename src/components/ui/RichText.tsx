import { PortableText, PortableTextComponents, type PortableTextBlock } from "@portabletext/react";
import Link from "next/link";
import { SanityImage } from "@/components/ui/SanityImage";
import { cn } from "@/lib/utils";

const linkClass = "font-medium text-link underline decoration-link/35 underline-offset-4 transition-colors hover:text-fg hover:decoration-fg/50";

// Typography plugin colours mapped onto the Grafit tokens (the site has no light theme).
const proseTheme = [
  "[--tw-prose-body:var(--fg-muted)] [--tw-prose-headings:var(--fg)] [--tw-prose-lead:var(--fg-muted)]",
  "[--tw-prose-links:var(--link)] [--tw-prose-bold:var(--fg)] [--tw-prose-counters:var(--fg-faint)]",
  "[--tw-prose-bullets:var(--fg-faint)] [--tw-prose-hr:var(--line-strong)] [--tw-prose-quotes:var(--fg)]",
  "[--tw-prose-quote-borders:var(--accent)] [--tw-prose-captions:var(--fg-faint)] [--tw-prose-code:var(--fg)]",
  "[--tw-prose-pre-code:var(--fg)] [--tw-prose-pre-bg:var(--surface-2)] [--tw-prose-th-borders:var(--line-strong)]",
  "[--tw-prose-td-borders:var(--line)] [--tw-prose-kbd:var(--fg)]",
  "prose-headings:font-semibold prose-headings:tracking-[-0.022em] prose-headings:scroll-mt-28",
  "prose-blockquote:border-l-2 prose-blockquote:font-normal prose-blockquote:not-italic",
  "prose-code:rounded-sm prose-code:bg-surface-3 prose-code:px-1.5 prose-code:py-0.5 prose-code:font-medium prose-code:before:content-none prose-code:after:content-none",
  "prose-pre:rounded-lg prose-pre:border prose-pre:border-line",
  "prose-strong:font-semibold prose-li:marker:text-fg-faint",
].join(" ");

const components: PortableTextComponents = {
  types: {
    image: ({ value }) => {
      if (!value?.asset) return null;
      const dimensions = value.asset.metadata?.dimensions;
      const width = dimensions?.width || 1200;
      const height = dimensions?.height || 800;

      const sizeMap: Record<string, string> = {
        "25": "w-full md:w-1/4",
        "33": "w-full md:w-1/3",
        "50": "w-full md:w-1/2",
        "75": "w-full md:w-3/4",
        "100": "w-full",
        // Fallback for old values
        half: "w-full md:w-1/2",
        large: "w-full md:w-3/4",
        full: "w-full",
      };

      let containerClasses = "relative my-8 ";

      if (value.alignment === "left") {
        containerClasses += "md:float-left md:mr-8 mb-6 ";
      } else if (value.alignment === "right") {
        containerClasses += "md:float-right md:ml-8 mb-6 ";
      } else if (value.alignment === "center") {
        containerClasses += "mx-auto flex flex-col items-center ";
      } else {
        containerClasses += "w-full ";
      }

      containerClasses += sizeMap[value.size] || "w-full";

      return (
        <figure className={containerClasses.trim()}>
          <SanityImage
            image={value}
            width={width}
            height={height}
            fit="max"
            className="h-auto w-full rounded-lg border border-line"
          />
          {value.caption && (
            <figcaption className="mt-3 text-center text-sm text-fg-faint">
              {value.caption}
            </figcaption>
          )}
        </figure>
      );
    },
    customHtml: ({ value }) => {
      if (!value?.html) return null;
      return (
        <div
          className="my-6 overflow-x-auto"
          dangerouslySetInnerHTML={{ __html: value.html }}
        />
      );
    },
  },
  marks: {
    textColor: ({ value, children }) => {
      // @sanity/color-input stores its color info inside the `hex` property.
      const colorHex = value?.hex;
      return <span style={{ color: colorHex }}>{children}</span>;
    },
    link: ({ value, children }) => {
      const isInternal = value?.href?.startsWith("/");
      return isInternal ? (
        <Link href={value.href} prefetch={false} className={linkClass}>
          {children}
        </Link>
      ) : (
        <a href={value.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
          {children}
        </a>
      );
    },
  },
};

export function RichText({ value, className }: { value?: PortableTextBlock[]; className?: string }) {
  if (!value) return null;
  return (
    <div className={cn("prose max-w-none flow-root break-words sm:prose-lg", proseTheme, className)}>
      <PortableText value={value} components={components} />
    </div>
  );
}
