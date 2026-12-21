import { after, NextResponse, type NextRequest } from "next/server";
import { createRateLimiter } from "@/lib/forms/server";
import { clientIp, isPanelConfigured, sendToPanel, serverContext } from "@/lib/panel-ingest";
import { clientBatchSchema } from "@/lib/tracking/schema";

// Visitor analytics events from the site's own pages, forwarded to the panel. Same origin, so no CORS
// and no third-party request in the browser.

const MAX_BODY_BYTES = 8_000;
const BOT_UA = /bot|crawl|spider|slurp|preview|headless|lighthouse|pingdom|uptime|monitor|facebookexternalhit|whatsapp/i;
const isLimited = createRateLimiter(120, 60 * 1000);

const noContent = () => new NextResponse(null, { status: 204 });

export async function POST(request: NextRequest) {
  if (!isPanelConfigured()) return noContent();
  if (BOT_UA.test(request.headers.get("user-agent") ?? "")) return noContent();
  // Only this site's own pages may report (browsers set Sec-Fetch-Site; older ones omit it).
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin") return NextResponse.json({ error: "forbidden" }, { status: 403 });
  if (isLimited(clientIp(request))) return NextResponse.json({ error: "rate_limit" }, { status: 429 });

  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_BYTES) return NextResponse.json({ error: "too_large" }, { status: 413 });
  const text = await request.text().catch(() => "");
  if (text.length > MAX_BODY_BYTES) return NextResponse.json({ error: "too_large" }, { status: 413 });

  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    return NextResponse.json({ error: "bad_request" }, { status: 400 });
  }
  const parsed = clientBatchSchema.safeParse(json);
  if (!parsed.success) return NextResponse.json({ error: "bad_request" }, { status: 400 });

  const context = serverContext(request);
  const at = new Date().toISOString();
  const events = parsed.data.events.map((event) => ({ ...event, ...context, at }));
  // Answer the browser right away; the forward runs after the response.
  after(() => sendToPanel({ kind: "events", events }));
  return noContent();
}
