// Browser side of the first-party visitor analytics (stored in the call.notrixa.com panel).
// Without analytics consent nothing is stored on the device and events carry no identifier;
// the server only adds an anonymous per-day hash. With consent a visitor id (localStorage)
// and a session id (sessionStorage) link visits and form submissions.
import { getConsent } from "@/lib/consent";
import type { ClientEvent, Entry, SubmissionMeta } from "./schema";

const VISITOR_KEY = "notrixa-vid";
const SESSION_KEY = "notrixa-sid";
const ENTRY_KEY = "notrixa-entry";
const UTM_KEYS = ["source", "medium", "campaign", "term", "content"] as const;

const enabled = () => typeof window !== "undefined" && !navigator.webdriver;

function storedId(storage: Storage, key: string) {
  let value = storage.getItem(key);
  if (!value) {
    value = crypto.randomUUID();
    storage.setItem(key, value);
  }
  return value;
}

function forgetIds() {
  try {
    localStorage.removeItem(VISITOR_KEY);
    sessionStorage.removeItem(SESSION_KEY);
    sessionStorage.removeItem(ENTRY_KEY);
  } catch {
    // Storage blocked: nothing was stored either.
  }
}

function ids(): { visitorId: string | null; sessionId: string | null } {
  if (getConsent() !== "granted") {
    forgetIds();
    return { visitorId: null, sessionId: null };
  }
  try {
    return { visitorId: storedId(localStorage, VISITOR_KEY), sessionId: storedId(sessionStorage, SESSION_KEY) };
  } catch {
    return { visitorId: null, sessionId: null };
  }
}

function device(): ClientEvent["device"] {
  const width = window.innerWidth;
  return width < 768 ? "mobile" : width < 1024 ? "tablet" : "desktop";
}

function referrerUrl() {
  try {
    return new URL(document.referrer);
  } catch {
    return null;
  }
}

function externalReferrer() {
  const ref = referrerUrl();
  if (!ref || ref.origin === location.origin) return null;
  // Not ref.origin: app referrers (android-app://com.google.android.googlequicksearchbox/…) have a "null" origin.
  return `${ref.protocol}//${ref.host}${ref.pathname}`.slice(0, 500);
}

// A reload or a full-page load from another page of this site continues a visit; only other loads start one.
function startsVisit() {
  const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
  return navigation?.type !== "reload" && referrerUrl()?.origin !== location.origin;
}

function readUtm(): Entry["utm"] {
  const params = new URLSearchParams(location.search);
  const utm: NonNullable<Entry["utm"]> = {};
  for (const key of UTM_KEYS) {
    const value = params.get(`utm_${key}`)?.trim().slice(0, 150);
    if (value) utm[key] = value;
  }
  return Object.keys(utm).length ? utm : null;
}

// Where this page load came from. Kept in memory (client navigations keep it); with consent also for the
// rest of the browser session, so a submission after a reload still knows its source.
let pageEntry: Entry | null = null;

function captureEntry(): Entry {
  const fresh: Entry = { path: location.pathname.slice(0, 300), referrer: externalReferrer(), utm: readUtm() };
  if (getConsent() === "granted") {
    try {
      const saved = sessionStorage.getItem(ENTRY_KEY);
      // A new external source (ad click, another site) starts a new attribution.
      if (saved && !fresh.referrer && !fresh.utm) return JSON.parse(saved) as Entry;
      sessionStorage.setItem(ENTRY_KEY, JSON.stringify(fresh));
    } catch {
      // Fall back to this page load only.
    }
  }
  return fresh;
}

function send(event: Omit<ClientEvent, "visitorId" | "sessionId" | "device">) {
  if (!enabled()) return;
  const body = JSON.stringify({ events: [{ ...event, ...ids(), device: device() }] });
  // sendBeacon survives page unloads; fall back to fetch where it is unavailable or refused.
  const queued = navigator.sendBeacon?.("/api/t", new Blob([body], { type: "application/json" }));
  if (!queued) void fetch("/api/t", { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json" } }).catch(() => {});
}

export function trackPageview(pathname: string) {
  if (!enabled()) return;
  const path = pathname.slice(0, 300);
  if (!pageEntry) {
    pageEntry = captureEntry();
    if (startsVisit()) {
      send({ type: "pageview", path, entry: true, referrer: pageEntry.referrer, utm: pageEntry.utm });
      return;
    }
  }
  send({ type: "pageview", path, entry: false });
}

export function trackForm(type: "form_start" | "form_field" | "form_submit", form: "demo" | "contact", attemptId: string, field?: string) {
  send({ type, path: location.pathname.slice(0, 300), form, attemptId, field: field ?? null });
}

export function submissionMeta(attemptId: string): SubmissionMeta | null {
  if (!enabled()) return null;
  const { visitorId, sessionId } = ids();
  // Without consent the submission must not be linkable to the anonymous funnel events of the same form view.
  return { attemptId: visitorId ? attemptId : null, visitorId, sessionId, entry: pageEntry, device: device() };
}
