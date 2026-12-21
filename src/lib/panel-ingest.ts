import "server-only";
import { createHash } from "node:crypto";
import type { NextRequest } from "next/server";
import type { ClientEvent, Entry, FormName } from "@/lib/tracking/schema";

// Sends visitor events and form submissions to the call.notrixa.com panel (POST /api/landing/ingest).

type MailRow = [label: string, value: string];

interface ServerContext {
  dailyId: string | null;
  country: string | null;
}

export type IngestEvent = ClientEvent & ServerContext & { at: string };

export interface IngestSubmission extends ServerContext {
  form: FormName;
  name: string;
  email: string;
  phone: string;
  company: string | null;
  website: string | null;
  rows: MailRow[];
  entry: Entry | null;
  visitorId: string | null;
  sessionId: string | null;
  attemptId: string | null;
  device: ClientEvent["device"];
  mailSent: boolean;
}

type IngestBody = { kind: "events"; events: IngestEvent[] } | { kind: "submission"; submission: IngestSubmission };

export const isPanelConfigured = () => Boolean(process.env.PANEL_INGEST_URL && process.env.LANDING_INGEST_SECRET);

/** True when the panel stored it. Never throws. */
export async function sendToPanel(body: IngestBody): Promise<boolean> {
  const { PANEL_INGEST_URL, LANDING_INGEST_SECRET } = process.env;
  if (!PANEL_INGEST_URL || !LANDING_INGEST_SECRET) return false;
  try {
    const res = await fetch(PANEL_INGEST_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${LANDING_INGEST_SECRET}` },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (!res.ok) console.error(`[panel-ingest] ${body.kind}: HTTP ${res.status}`);
    return res.ok;
  } catch (error) {
    console.error(`[panel-ingest] ${body.kind}: failed`, error instanceof Error ? error.message : error);
    return false;
  }
}

// Vercel sets x-vercel-forwarded-for itself; x-forwarded-for can be spoofed without a trusted proxy.
export function clientIp(request: NextRequest) {
  const forwarded = (name: string) => request.headers.get(name)?.split(",")[0]?.trim();
  return forwarded("x-vercel-forwarded-for") || forwarded("x-forwarded-for") || request.headers.get("x-real-ip") || "unknown";
}

const istanbulDay = () => new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Istanbul" });

/**
 * Anonymous visitor key that changes every day: counts unique visitors without storing anything on the
 * device or keeping the IP. Peppered with the ingest secret so it cannot be rebuilt from an IP alone.
 */
export function serverContext(request: NextRequest): ServerContext {
  const pepper = process.env.LANDING_INGEST_SECRET;
  const country = request.headers.get("x-vercel-ip-country");
  const dailyId = pepper
    ? createHash("sha256")
        .update(`${pepper}|${istanbulDay()}|${clientIp(request)}|${request.headers.get("user-agent") ?? ""}`)
        .digest("hex")
        .slice(0, 32)
    : null;
  return { dailyId, country: country && /^[A-Z]{2}$/.test(country) ? country : null };
}
