import { stageText, type Stage } from "@/components/site/Station";
import type { Tone } from "@/types";

// A step's chip takes its stage colour; a negative outcome is trouble and reads carmine wherever it happens.
export const chipColor = (stage: Stage, tone?: Tone) => (tone === "bad" ? "text-bad" : stageText[stage]);

export const resultColor: Record<Tone, string> = { ok: "text-ok", bad: "text-bad", warn: "text-warn", neutral: "text-fg-muted" };

export const isStoreWrite = (tag?: string) => tag?.startsWith("Notrixa:") ?? false;
