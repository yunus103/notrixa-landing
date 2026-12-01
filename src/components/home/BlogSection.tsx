import { Section } from "@/components/site/Section";
import { SectionHeader } from "@/components/site/SectionHeader";
import { ButtonLink } from "@/components/site/ButtonLink";
import { BlogCard } from "@/components/blog/BlogCard";
import type { BlogPost, LinkButton } from "@/types";

interface BlogSectionProps {
  title?: string;
  subtitle?: string;
  /** Link to /blog; rendered only when its label comes from Sanity. */
  allPostsButton?: LinkButton;
  posts?: BlogPost[];
}

// Swaps in-word hyphens for U+2011 (non-breaking hyphen) so words like "e-ticaret" never split across lines on narrow screens.
function keepHyphenatedWords(text: string) {
  return text.replace(/(\p{L})-(?=\p{L})/gu, "$1‑");
}

export function BlogSection({ title, subtitle, allPostsButton, posts = [] }: BlogSectionProps) {
  const visible = posts.slice(0, 3);
  if (!title || visible.length === 0) return null;

  return (
    <Section id="blog" background="raised">
      <SectionHeader title={keepHyphenatedWords(title)} lead={subtitle}>
        {allPostsButton && <ButtonLink button={allPostsButton} variant="secondary" size="sm" arrow className="self-start" />}
      </SectionHeader>

      {/* Tablet shows two cards side by side; a lone third card would leave an empty half row. */}
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {visible.map((post) => (
          <li key={post._id ?? post.slug.current} className="md:max-lg:[&:nth-child(3)]:hidden">
            <BlogCard post={{ ...post, title: keepHyphenatedWords(post.title) }} headingLevel="h3" />
          </li>
        ))}
      </ul>
    </Section>
  );
}
