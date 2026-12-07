import type { MetadataRoute } from "next";
import { getLayoutData } from "@/lib/seo";

// Matches --bg in src/styles/theme.css and the viewport themeColor in app/layout.tsx.
const PAPER = "#f5f6f2";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { settings } = await getLayoutData();

  return {
    name: settings?.siteTagline ? `${settings.siteName} | ${settings.siteTagline}` : settings?.siteName,
    short_name: settings?.siteName,
    description: settings?.defaultSeo?.metaDescription,
    lang: "tr",
    start_url: "/",
    display: "standalone",
    background_color: PAPER,
    theme_color: PAPER,
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
