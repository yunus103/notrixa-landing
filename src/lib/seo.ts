import { Metadata } from "next";
import { cache } from "react";
import { cachedFetch } from "@/sanity/lib/client";
import { layoutQuery } from "@/sanity/lib/queries";
import { urlForImage } from "@/sanity/lib/image";
import { getSiteUrl } from "./utils";
import { SanityImage, SiteSettings, Navigation, SeoSettings } from "@/types";

type BuildMetadataParams = {
  title?: string;
  description?: string;
  ogImage?: SanityImage;
  canonicalPath?: string;
  noIndex?: boolean;
  pageSeo?: SeoSettings;
  /** Turns og:type into "article" with publish/modify dates. */
  article?: { publishedTime?: string; modifiedTime?: string };
};

import { toPlainText, type PortableTextBlock } from "@portabletext/react";

export function portableTextToPlainText(value?: PortableTextBlock[], maxLength = 160): string | undefined {
  if (!value?.length) return undefined;
  const text = toPlainText(value).replace(/\s+/g, " ").trim();
  if (!text) return undefined;
  return text.length > maxLength ? `${text.slice(0, maxLength - 3).trimEnd()}...` : text;
}

export interface LayoutData {
  settings: SiteSettings;
  navigation: Navigation;
}

export const getLayoutData = cache(
  (): Promise<LayoutData> =>
    cachedFetch<LayoutData>(layoutQuery, {}, { next: { tags: ["layout"] } })
);

export async function buildMetadata(params: BuildMetadataParams = {}): Promise<Metadata> {
  const { settings } = await getLayoutData();

  const siteName = settings?.siteName;
  const siteTagline = settings?.siteTagline || "";
  const defaultMetaTitle = settings?.defaultSeo?.metaTitle || "";
  const isHomePage = params.canonicalPath === "/";

  let title = "";

  if (isHomePage) {
    // Ana Sayfa: En kaliteli yöntem
    // 1. Sayfa SEO alanına girilmiş ÖZEL BAŞLIK (Tam metni basar)
    // 2. Site Ayarları -> Varsayılan SEO Başlığı (Tam metni basar)
    // 3. Site Adı | Slogan
    // 4. Site Adı
    const customTitle = params.pageSeo?.metaTitle || defaultMetaTitle;
    
    if (customTitle) {
      title = customTitle;
    } else {
      title = siteTagline ? `${siteName} | ${siteTagline}` : siteName;
    }
  } else {
    // Diğer Sayfalar: Standard [Başlık] | [Site Adı]
    const pageTitle = params.pageSeo?.metaTitle || params.title || "";
    title = pageTitle ? `${pageTitle} | ${siteName}` : siteName;
  }

  const description = params.pageSeo?.metaDescription || params.description || settings?.defaultSeo?.metaDescription;
  const ogImageSource = params.pageSeo?.ogImage || params.ogImage || settings?.defaultOgImage;
  const siteUrl = getSiteUrl();
  const canonicalUrl =
    params.pageSeo?.canonicalUrl ||
    (params.canonicalPath ? `${siteUrl}${params.canonicalPath}` : undefined);
  const noIndex = params.pageSeo?.noIndex || params.noIndex || false;

  const faviconUrl = settings?.favicon?.asset?.url;
  // Without a Sanity override, fall back to the generated app/opengraph-image route. It has to be named
  // explicitly: a page-level openGraph object replaces the root segment's file-based image.
  const sanityOgUrl = urlForImage(ogImageSource)?.width(1200).height(630).url();
  const ogImage = sanityOgUrl
    ? { url: sanityOgUrl, width: 1200, height: 630 }
    : { url: "/opengraph-image", width: 1200, height: 630, alt: siteName };

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    // File-based app/icon.png, apple-icon.png and favicon.ico are the default; Sanity can override them.
    ...(faviconUrl && { icons: { icon: faviconUrl, shortcut: faviconUrl, apple: faviconUrl } }),
    robots: noIndex ? "noindex, nofollow" : "index, follow",
    ...(canonicalUrl && { alternates: { canonical: canonicalUrl } }),
    openGraph: {
      title,
      description: description || "",
      siteName,
      ...(canonicalUrl && { url: canonicalUrl }),
      images: [ogImage],
      locale: "tr_TR",
      ...(params.article
        ? { type: "article", publishedTime: params.article.publishedTime, modifiedTime: params.article.modifiedTime }
        : { type: "website" }),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: description || "",
      images: [ogImage.url],
    },
    verification: {
      google: settings?.googleSearchConsoleId || undefined,
    },
  };
}

