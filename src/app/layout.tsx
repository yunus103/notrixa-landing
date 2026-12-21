import type { Metadata, Viewport } from "next";
import { Archivo, Geist_Mono, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import { buildMetadata, getLayoutData } from "@/lib/seo";

import { ConsentAnalytics } from "@/components/consent/ConsentAnalytics";
import { JsonLd, organizationJsonLd, websiteJsonLd } from "@/components/seo/JsonLd";
import NextTopLoader from "nextjs-toploader";

// latin-ext is required for Turkish glyphs (ğ, ş, ı, İ).
const sans = Hanken_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-hanken",
});

// Hanken Grotesk has no lira sign (U+20BA). Archivo sits second in --font-sans, so the browser takes only
// that missing glyph from it.
const lira = Archivo({
  subsets: ["latin-ext"],
  variable: "--font-archivo",
});

// Data only (order ids, times, tracking numbers).
const mono = Geist_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-geist-mono",
});

// Matches --bg in src/styles/theme.css.
export const viewport: Viewport = {
  themeColor: "#f5f6f2",
  colorScheme: "light",
};

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata();
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { settings } = await getLayoutData();

  return (
    <html lang="tr" className={`${sans.variable} ${lira.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <noscript>
          <style>{`[data-fade-in]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {/* Sayfa geçişlerinde üstte ince ilerleme çubuğu — marka rengi kullanır */}
        <NextTopLoader
          color="var(--primary)"
          height={3}
          showSpinner={false}
          shadow={false}
          speed={200}
          crawlSpeed={200}
        />
        <ConsentAnalytics gaId={settings?.gaId} gtmId={settings?.gtmId} metaPixelId={settings?.metaPixelId} />
        <JsonLd data={organizationJsonLd(settings)} />
        <JsonLd data={websiteJsonLd(settings)} />
        {children}
      </body>
    </html>
  );
}
