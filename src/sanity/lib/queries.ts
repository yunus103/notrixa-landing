import { groq } from "next-sanity";

// ─── Shared Fragments ──────────────────────────────────────────────────────────

/**
 * Shared GROQ projection for SanityImage fields.
 * Includes LQIP blur preview, dimensions, alt text, hotspot, and crop.
 */
export const imageFields = /* groq */ `{
  asset->{ _id, url, metadata { lqip, dimensions } },
  alt,
  hotspot,
  crop
}`;

// ─── Layout ────────────────────────────────────────────────────────────────────
// Her sayfada bir kez çekilir — header, footer, global ayarlar
export const layoutQuery = groq`{
  "settings": *[_type == "siteSettings"][0] {
    siteName, siteTagline,
    logo ${imageFields},
    logoHeight,
    favicon { asset->{ _id, url } },
    contactInfo { phone, email, address, whatsappNumber, mapIframe },
    socialLinks[] { platform, url },
    gaId, gtmId, googleSearchConsoleId,
    loginButton, headerCta, footerText, skipLinkLabel,
    cookieBanner { title, text, acceptLabel, rejectLabel, settingsLabel, policyLink },
    legalLabels,
    defaultSeo { metaTitle, metaDescription },
    defaultOgImage ${imageFields}
  },
  "navigation": *[_type == "navigation"][0] {
    headerLinks[] { label, href, openInNewTab, subLinks[] { label, href, openInNewTab } },
    footerLinks[] { label, href, openInNewTab, subLinks[] { label, href, openInNewTab } },
    legalLinks[] { label, href, openInNewTab }
  }
}`;

// ─── Sayfalar ──────────────────────────────────────────────────────────────────

export const homePageQuery = groq`*[_type == "homePage"][0] {
  hero,
  stats,
  problem,
  howItWorks,
  panel { ..., screens[] { ..., image ${imageFields} } },
  setup { ..., integrations[] { ..., logo ${imageFields} }, carriers[] { ..., logo ${imageFields} } },
  comparison,
  references { ..., items[] { ..., logo ${imageFields} } },
  security,
  pricing,
  faq,
  finalCta,
  blog {
    enabled, title, intro, allPostsButton,
    featuredPosts[]-> {
      title, slug, excerpt, publishedAt,
      category->{ title, slug },
      mainImage ${imageFields}
    }
  },
  seo
}`;

export const demoPageQuery = groq`*[_type == "demoPage"][0] {
  title, intro,
  responseNote, flowTitle, previewTitle, previewItems, calcCard, form, seo
}`;

export const aboutPageQuery = groq`*[_type == "aboutPage"][0] {
  heroTitle, heroSubtitle,
  heroImage ${imageFields},
  pageTitle, missionTitle, missionText, storyTitle, body,
  mainImage ${imageFields},
  valuesTitle, values[] { _key, title, description },
  teamTitle, teamText,
  team[] { _key, name, role, photo ${imageFields} },
  seo
}`;

// Inner pages (blog post, about) reuse the homepage closing call-to-action copy.
export const pageCtaQuery = groq`*[_type == "homePage"][0].finalCta { title, text, primaryButton, secondaryButton, calcLine }`;

export const contactPageQuery = groq`*[_type == "contactPage"][0] {
  heroTitle, heroSubtitle,
  heroImage ${imageFields},
  pageTitle, pageSubtitle, infoLabels, demoText, demoButton,
  showForm, formTitle, successMessage, form,
  "contactInfo": *[_type == "siteSettings"][0].contactInfo,
  seo
}`;

export const blogPageQuery = groq`*[_type == "blogPage"][0] {
  heroTitle, heroSubtitle,
  heroImage ${imageFields},
  pageTitle, pageSubtitle, ctaLabel, ctaLink,
  allLabel, filterLabel, emptyTitle, emptyText,
  readingTimeSuffix, backLabel, relatedTitle, tagsLabel,
  seo
}`;

export const servicesPageQuery = groq`*[_type == "servicesPage"][0] {
  heroTitle, heroSubtitle,
  heroImage ${imageFields},
  pageTitle, pageSubtitle, ctaLabel, ctaLink, seo
}`;

export const projectsPageQuery = groq`*[_type == "projectsPage"][0] {
  heroTitle, heroSubtitle,
  heroImage ${imageFields},
  pageTitle, pageSubtitle, ctaLabel, ctaLink, seo
}`;

// ─── Blog ──────────────────────────────────────────────────────────────────────

// ~1300 characters of Turkish prose per minute of reading; the UI rounds up to at least 1.
const readingMinutes = /* groq */ `"readingMinutes": round(length(pt::text(body)) / 1300)`;

export const blogListQuery = groq`*[_type == "blogPost"] | order(publishedAt desc) {
  _id, title, slug, excerpt, publishedAt, category->{title, slug}, ${readingMinutes},
  mainImage ${imageFields}
}`;

export const blogFallbackQuery = groq`*[_type == "blogPost"] | order(publishedAt desc)[0...3] {
  title, slug, excerpt, publishedAt, category->{title, slug},
  mainImage ${imageFields}
}`;

export const blogPostBySlugQuery = groq`*[_type == "blogPost" && slug.current == $slug][0] {
  _id, _updatedAt, title, slug, publishedAt, excerpt, category->{_id, title, slug}, seoTags, ${readingMinutes},
  mainImage ${imageFields},
  body[] {
    ...,
    _type == "image" => {
      asset->{ _id, url, metadata { lqip, dimensions } },
      alt, alignment, size, hotspot, crop
    }
  },
  seo
}`;

export const blogCategoriesQuery = groq`*[_type == "blogCategory"] | order(title asc) {
  _id, title, slug
}`;

export const blogListByCategorySlugQuery = groq`*[_type == "blogPost" && category->slug.current == $slug] | order(publishedAt desc) {
  title, slug, excerpt, publishedAt, category->{title, slug},
  mainImage ${imageFields}
}`;

export const blogRelatedPostsQuery = groq`*[_type == "blogPost" && category._ref == $categoryId && _id != $currentPostId] | order(publishedAt desc)[0...3] {
  _id, title, slug, excerpt, publishedAt, category->{title, slug}, ${readingMinutes},
  mainImage ${imageFields}
}`;

// ─── Hizmetler ─────────────────────────────────────────────────────────────────

export const serviceListQuery = groq`*[_type == "service"] | order(_createdAt asc) {
  title, slug,
  mainImage ${imageFields}
}`;

export const serviceFallbackQuery = groq`*[_type == "service"] | order(_createdAt asc)[0...3] {
  title, slug,
  mainImage ${imageFields}
}`;

export const serviceBySlugQuery = groq`*[_type == "service" && slug.current == $slug][0] {
  title, slug,
  mainImage ${imageFields},
  body[] {
    ...,
    _type == "image" => { asset->{ _id, url, metadata { lqip, dimensions } }, alt, alignment, size, hotspot, crop }
  },
  seo
}`;

// ─── Projeler ──────────────────────────────────────────────────────────────────

export const projectListQuery = groq`*[_type == "project"] | order(_createdAt asc) {
  title, slug,
  mainImage ${imageFields}
}`;

export const projectFallbackQuery = groq`*[_type == "project"] | order(_createdAt asc)[0...3] {
  title, slug,
  mainImage ${imageFields}
}`;

export const projectBySlugQuery = groq`*[_type == "project" && slug.current == $slug][0] {
  title, slug,
  mainImage ${imageFields},
  body[] {
    ...,
    _type == "image" => { asset->{ _id, url, metadata { lqip, dimensions } }, alt, alignment, size, hotspot, crop }
  },
  seo
}`;

// ─── Sitemap ───────────────────────────────────────────────────────────────────

export const allSlugsForSitemapQuery = groq`{
  "pages": {
    "home": *[_type == "homePage"][0] { _updatedAt, "noIndex": seo.noIndex },
    "demo": *[_type == "demoPage"][0] { _updatedAt, "noIndex": seo.noIndex },
    "about": *[_type == "aboutPage"][0] { _updatedAt, "noIndex": seo.noIndex },
    "contact": *[_type == "contactPage"][0] { _updatedAt, "noIndex": seo.noIndex },
    "blog": *[_type == "blogPage"][0] { _updatedAt, "noIndex": seo.noIndex },
    "services": *[_type == "servicesPage"][0] { _updatedAt, "noIndex": seo.noIndex },
    "projects": *[_type == "projectsPage"][0] { _updatedAt, "noIndex": seo.noIndex }
  },
  "blogPosts": *[_type == "blogPost" && defined(slug.current) && !(seo.noIndex == true)] { "slug": slug.current, _updatedAt },
  "services": *[_type == "service" && defined(slug.current) && !(seo.noIndex == true)] { "slug": slug.current, _updatedAt },
  "projects": *[_type == "project" && defined(slug.current) && !(seo.noIndex == true)] { "slug": slug.current, _updatedAt },
  "legalPages": *[_type == "legalPage" && defined(slug.current) && !(seo.noIndex == true)] { "slug": slug.current, _updatedAt }
}`;

// ─── Varsayılan SEO ────────────────────────────────────────────────────────────

export const defaultSeoQuery = groq`*[_type == "siteSettings"][0] {
  "title": defaultSeo.metaTitle,
  "description": defaultSeo.metaDescription,
  "ogImage": defaultOgImage,
  siteName,
  siteTagline,
  favicon { asset->{ _id, url } },
  googleSearchConsoleId
}`;

export const blogSlugsQuery = groq`*[_type == "blogPost" && defined(slug.current)] { "slug": slug.current }`;
export const projectSlugsQuery = groq`*[_type == "project" && defined(slug.current)] { "slug": slug.current }`;
export const serviceSlugsQuery = groq`*[_type == "service" && defined(slug.current)] { "slug": slug.current }`;
export const legalSlugsQuery = groq`*[_type == "legalPage" && defined(slug.current)] { "slug": slug.current }`;

export const legalListQuery = groq`*[_type == "legalPage" && defined(slug.current)] | order(order asc, title asc) { title, "slug": slug.current }`;

export const legalPageBySlugQuery = groq`*[_type == "legalPage" && slug.current == $slug][0] {
  title, slug, summary, version, updatedAt, body, seo
}`;
