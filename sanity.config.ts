import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";
import { singletonPlugin } from "./src/sanity/plugins/singletonPlugin";
import { media } from "sanity-plugin-media";
import { trTRLocale } from "@sanity/locale-tr-tr";

import { SINGLETONS } from "./src/sanity/singletons";

export default defineConfig({
  basePath: "/studio",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  title: "Notrixa İçerik Paneli",
  schema: { types: schemaTypes },
  plugins: [
    structureTool({ structure }),
    // GROQ playground is a developer tool; hide it from editors in production.
    ...(process.env.NODE_ENV === "development" ? [visionTool({ defaultApiVersion: "2024-01-01" })] : []),
    singletonPlugin(SINGLETONS),
    media(),
    trTRLocale(),
  ],
});
