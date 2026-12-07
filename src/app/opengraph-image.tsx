import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getLayoutData } from "@/lib/seo";

// Fallback share image; buildMetadata points here when siteSettings.defaultOgImage is empty.
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Brand tokens from src/styles/theme.css (paper ground, ink text).
const PAPER = "#f5f6f2";
const INK = "#0f1d17";

export default async function OpengraphImage() {
  const [{ settings }, logo] = await Promise.all([
    getLayoutData(),
    readFile(path.join(process.cwd(), "public/brand/logo-full.png")),
  ]);
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: PAPER,
          color: INK,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain <img> only. */}
        <img src={logoSrc} width={692} height={144} alt="" />
        {settings?.siteTagline && (
          <div style={{ marginTop: 56, fontSize: 52, fontWeight: 700, lineHeight: 1.15, maxWidth: 960 }}>{settings.siteTagline}</div>
        )}
      </div>
    ),
    size
  );
}
