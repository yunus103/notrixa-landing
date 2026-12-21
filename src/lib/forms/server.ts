import "server-only";
import { NextResponse, type NextRequest } from "next/server";
import nodemailer from "nodemailer";
import type { z } from "zod";
import { clientIp, isPanelConfigured, sendToPanel, serverContext } from "@/lib/panel-ingest";
import { META_FIELD, submissionMetaSchema, type FormName } from "@/lib/tracking/schema";
import { HONEYPOT_FIELD, toFieldErrors } from "./validation";

const MAX_BODY_BYTES = 16_000;

const MAX_TRACKED_IPS = 10_000;
const SWEEP_INTERVAL_MS = 60_000;

// In-memory and per server instance: on serverless each warm instance keeps its own
// counter, so this throttles casual abuse only. Use a shared store (e.g. Redis) if needed.
export function createRateLimiter(max: number, windowMs: number) {
  const hits = new Map<string, { count: number; resetAt: number }>();
  let lastSweep = 0;
  return (key: string) => {
    const now = Date.now();
    if (now - lastSweep > SWEEP_INTERVAL_MS) {
      lastSweep = now;
      for (const [k, entry] of hits) if (now > entry.resetAt) hits.delete(k);
    }
    const entry = hits.get(key);
    if (!entry || now > entry.resetAt) {
      if (!entry && hits.size >= MAX_TRACKED_IPS) hits.delete(hits.keys().next().value as string); // oldest first (insertion order)
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return false;
    }
    entry.count += 1;
    return entry.count > max;
  };
}

type BodyResult = { ok: true; data: unknown } | { ok: false; status: 400 | 413 | 415 };

// Reads at most MAX_BODY_BYTES regardless of the (client-controlled) Content-Length header.
async function readJsonBody(request: NextRequest): Promise<BodyResult> {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return { ok: false, status: 415 };
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return { ok: false, status: 413 };
  if (!request.body) return { ok: false, status: 400 };

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BODY_BYTES) {
      await reader.cancel();
      return { ok: false, status: 413 };
    }
    chunks.push(value);
  }

  try {
    return { ok: true, data: JSON.parse(Buffer.concat(chunks).toString("utf8")) };
  } catch {
    return { ok: false, status: 400 };
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

type MailRow = [label: string, value: string];

function renderHtml(heading: string, rows: MailRow[]) {
  const body = rows
    .map(
      ([label, value]) =>
        `<tr><th align="left" valign="top" style="padding:6px 16px 6px 0;color:#555;font-weight:600;white-space:nowrap">${escapeHtml(label)}</th>` +
        `<td style="padding:6px 0">${escapeHtml(value || "-").replace(/\r?\n/g, "<br>")}</td></tr>`
    )
    .join("");
  return `<div style="font-family:Arial,sans-serif;font-size:14px;color:#111"><h2 style="font-size:18px">${escapeHtml(heading)}</h2><table cellspacing="0" cellpadding="0">${body}</table></div>`;
}

const renderText = (heading: string, rows: MailRow[]) =>
  [heading, "", ...rows.map(([label, value]) => `${label}: ${value || "-"}`)].join("\n");

const isMailConfigured = () => {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS, CONTACT_FORM_TO } = process.env;
  return Boolean(SMTP_HOST && SMTP_USER && SMTP_PASS && CONTACT_FORM_TO);
};

async function sendMail(subject: string, rows: MailRow[], replyTo: string) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_FORM_TO } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_FORM_TO) throw new Error("SMTP is not configured");

  const port = Number(SMTP_PORT) || 587;
  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  // Subject and sender are fixed; the only user value in headers is the zod-validated reply-to address.
  await transporter.sendMail({
    from: { name: "Notrixa Web Sitesi", address: SMTP_USER },
    to: CONTACT_FORM_TO,
    replyTo,
    subject,
    text: renderText(subject, rows),
    html: renderHtml(subject, rows),
  });
}

interface FormFields {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  storeUrl?: string;
}

interface FormHandlerOptions<T extends FormFields> {
  /** Form name in the panel. */
  form: FormName;
  /** A schema, or a loader for one (e.g. built from CMS-managed option lists). */
  schema: z.ZodType<T> | (() => Promise<z.ZodType<T>>);
  subject: string;
  rows: (data: T) => MailRow[];
  rateLimit?: { max: number; windowMs: number };
}

/** POST handler for a site form: body checks, rate limit, honeypot, zod validation, notification mail, panel record. */
export function createFormHandler<T extends FormFields>({
  form,
  schema,
  subject,
  rows,
  rateLimit = { max: 5, windowMs: 10 * 60 * 1000 },
}: FormHandlerOptions<T>) {
  const isLimited = createRateLimiter(rateLimit.max, rateLimit.windowMs);

  return async function POST(request: NextRequest) {
    if (isLimited(clientIp(request))) return NextResponse.json({ error: "rate_limit" }, { status: 429 });

    const body = await readJsonBody(request);
    if (!body.ok) return NextResponse.json({ error: "bad_request" }, { status: body.status });

    const data = body.data;
    if (typeof data !== "object" || data === null || Array.isArray(data)) {
      return NextResponse.json({ error: "bad_request" }, { status: 400 });
    }

    // Bots get a normal-looking success so they don't adapt.
    const honeypot = (data as Record<string, unknown>)[HONEYPOT_FIELD];
    if (typeof honeypot === "string" && honeypot.length > 0) return NextResponse.json({ ok: true });

    const activeSchema = typeof schema === "function" ? await schema() : schema;
    const result = activeSchema.safeParse(data);
    if (!result.success) {
      return NextResponse.json({ error: "validation", fields: toFieldErrors(result.error) }, { status: 400 });
    }

    const mailRows = rows(result.data);
    let mailSent = false;
    if (isMailConfigured()) {
      try {
        await sendMail(subject, mailRows, result.data.email);
        mailSent = true;
      } catch (error) {
        console.error(`[form] ${subject}: mail failed`, error instanceof Error ? error.message : error);
      }
    }

    // Tracking metadata is optional: a malformed one never blocks the submission.
    const meta = submissionMetaSchema.safeParse((data as Record<string, unknown>)[META_FIELD]);
    const m = meta.success ? meta.data : null;
    // The panel keeps every submission, so a lead survives a mail outage (and vice versa).
    const stored =
      isPanelConfigured() &&
      (await sendToPanel({
        kind: "submission",
        submission: {
          form,
          name: result.data.name,
          email: result.data.email,
          phone: result.data.phone ?? "",
          company: result.data.company || null,
          website: result.data.storeUrl || null,
          rows: mailRows,
          entry: m?.entry ?? null,
          visitorId: m?.visitorId ?? null,
          sessionId: m?.sessionId ?? null,
          attemptId: m?.attemptId ?? null,
          device: m?.device ?? null,
          mailSent,
          // No dailyId: it would tie the submitter's name to their anonymous (no-consent) browsing that day.
          dailyId: null,
          country: serverContext(request).country,
        },
      }));

    if (mailSent || stored) return NextResponse.json({ ok: true });
    console.error(`[form] ${subject}: neither mail nor panel accepted the submission`);
    return NextResponse.json({ error: "server" }, { status: 500 });
  };
}
