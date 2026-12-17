/**
 * The site's one measurement helper: track(name, props).
 *
 * Call it at the moment the thing actually happens — never on load, never
 * for a restored result. Each call is reported three ways:
 *   1. pushed to window.__shipsiteEvents ({name, path, at}), on preview and
 *      production, so events are readable before the vendors load;
 *   2. fanned out on production builds to every analytics platform the page
 *      loads — gtag("event", …) when GA4 is configured, window.plausible(…)
 *      when Plausible is configured, clarity("event", …) then clarity("set",
 *      "funnel_step", …) when Clarity is configured — each only when its id
 *      exists in src/lib/site-settings.ts and its script is present;
 *   3. POSTed to the site's own Worker at /api/_site/events as
 *      {name, path, props, sid} with navigator.sendBeacon, falling back to
 *      fetch keepalive, on production builds — preview deploys included, so
 *      the preview's shipsite_events stays readable; `next dev` sends
 *      nothing.
 *
 * Privacy: the measurement mode follows the site's settings
 * (runtimePrivacy.analytics; "aggregate" when unset, which is this site's
 * mode). Aggregate sends no sid and keeps nothing in the browser — no
 * cookie, no sessionStorage, no localStorage. In the "session" mode nothing
 * is sent until the consent control dispatches
 * CustomEvent("shipsite:analytics-consent", {detail: true}) or calls
 * allowMeasurement(true); the sid is then 16 random lowercase hex
 * characters from crypto.getRandomValues, kept in sessionStorage with the
 * time of the tab's last event, remade in a new tab or after 30 minutes
 * without an event — never a cookie, never in localStorage.
 *
 * The server-only payment names (checkout_started, checkout_completed,
 * purchase, refund, paid_task, checkout_expired, payment_failed,
 * checkout_error) are refused here as well: only the Worker's own checkout
 * and webhook code writes them. Probe marking for x-shipsite-probe /
 * x-shipsite-qa-visit happens in the Worker, which reads those request
 * headers on the POST — the page cannot read its own headers, so it never
 * fakes a probe flag and never strips one a caller set.
 */

import { siteSettings } from "@/lib/site-settings";

type AnalyticsMode = "none" | "aggregate" | "session";

interface AnalyticsTags {
  ga4?: string;
  clarity?: string;
  gtm?: string;
  cloudflare?: string;
  plausible?: { src?: string; domain?: string };
}

interface SettingsWithPrivacy {
  analyticsTags?: AnalyticsTags;
  runtimePrivacy?: { analytics?: AnalyticsMode };
}

interface ShipsiteWindow extends Window {
  __shipsiteEvents?: Array<{ name: string; path: string; at: string }>;
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  plausible?: (name: string, options?: { props?: Record<string, unknown> }) => void;
  clarity?: (...args: unknown[]) => void;
}

const settings = siteSettings as unknown as SettingsWithPrivacy;

const ANALYTICS_TAGS: AnalyticsTags = settings.analyticsTags ?? {};
const MEASUREMENT_MODE: AnalyticsMode = settings.runtimePrivacy?.analytics ?? "aggregate";

/** Names only the Worker's own payment code may write — never the page. */
const SERVER_ONLY_EVENT_NAMES: ReadonlySet<string> = new Set([
  "checkout_started",
  "checkout_completed",
  "purchase",
  "refund",
  "paid_task",
  "checkout_expired",
  "payment_failed",
  "checkout_error",
]);

const EVENT_NAME = /^[a-z][a-z0-9_]{1,39}$/;
const RECORD_ENDPOINT = "/api/_site/events";
const SID_KEY = "shipsite_sid";
const LANDING_KEY = "shipsite_landing";
const FIRST_VISIT_KEY = "shipsite_first_visit";
const SID_TTL_MS = 30 * 60 * 1000;

/** A production build (`next build`): preview and production deploys, never `next dev`. */
const IS_PRODUCTION_BUILD = process.env.NODE_ENV !== "development";
/** The vendor tags load only when the deploy build sets NEXT_PUBLIC_BUILD_ENV=production. */
const LOADS_VENDOR_TAGS = process.env.NEXT_PUBLIC_BUILD_ENV === "production";

let consented = false;
let consentListenerBound = false;

/** A consent control may call this directly instead of dispatching the event. */
export function allowMeasurement(allowed: boolean): void {
  consented = allowed;
}

function bindConsentListener(): void {
  if (consentListenerBound || typeof window === "undefined") return;
  consentListenerBound = true;
  window.addEventListener("shipsite:analytics-consent", (event) => {
    consented = (event as CustomEvent<boolean | undefined>).detail === true;
  });
}

/** 16 random lowercase hex characters from crypto.getRandomValues. */
function newSid(): string {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  let hex = "";
  for (let i = 0; i < bytes.length; i += 1) {
    hex += bytes[i].toString(16).padStart(2, "0");
  }
  return hex;
}

function currentSid(): string {
  if (MEASUREMENT_MODE !== "session" || !consented) return "";
  try {
    const now = Date.now();
    const stored = window.sessionStorage.getItem(SID_KEY);
    if (stored) {
      const parsed = JSON.parse(stored) as { sid?: unknown; at?: unknown };
      if (
        typeof parsed.sid === "string" &&
        typeof parsed.at === "number" &&
        now - parsed.at < SID_TTL_MS
      ) {
        window.sessionStorage.setItem(SID_KEY, JSON.stringify({ sid: parsed.sid, at: now }));
        return parsed.sid;
      }
    }
    const sid = newSid();
    window.sessionStorage.setItem(SID_KEY, JSON.stringify({ sid, at: now }));
    return sid;
  } catch {
    return ""; // storage unavailable — degrade to an anonymous count
  }
}

/**
 * Entrance extras for page_view, "session" mode after consent only:
 * returning (from a first-visit date in localStorage, never an id) and the
 * landing path kept in sessionStorage for checkout attribution. Keeps
 * nothing in the browser in any other mode.
 */
export function sessionEntranceExtras(path: string): Record<string, unknown> {
  bindConsentListener();
  if (MEASUREMENT_MODE !== "session" || !consented || typeof window === "undefined") {
    return {};
  }
  try {
    const today = new Date().toISOString().slice(0, 10);
    const firstVisit = window.localStorage.getItem(FIRST_VISIT_KEY);
    window.localStorage.setItem(FIRST_VISIT_KEY, firstVisit ?? today);
    window.sessionStorage.setItem(LANDING_KEY, path);
    return { returning: firstVisit !== null && firstVisit !== today };
  } catch {
    return {};
  }
}

function fanOutToVendors(name: string, props: Record<string, unknown>): void {
  if (!LOADS_VENDOR_TAGS) return;
  const w = window as ShipsiteWindow;
  if (ANALYTICS_TAGS.ga4 && typeof w.gtag === "function") {
    w.gtag("event", name, props);
  }
  if (ANALYTICS_TAGS.plausible && typeof w.plausible === "function") {
    w.plausible(name, { props });
  }
  if (ANALYTICS_TAGS.clarity && typeof w.clarity === "function") {
    w.clarity("event", name);
    w.clarity("set", "funnel_step", name);
  }
}

function postToWorker(name: string, path: string, props: Record<string, unknown>): void {
  const body = JSON.stringify({ name, path, props, sid: currentSid() });
  if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
    if (navigator.sendBeacon(RECORD_ENDPOINT, new Blob([body], { type: "application/json" }))) {
      return;
    }
  }
  void fetch(RECORD_ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => undefined);
}

/**
 * The one helper for the plan's key events (and page_view). It fires only
 * when the caller reports the moment and synthesizes nothing itself.
 */
export function track(name: string, props: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  if (MEASUREMENT_MODE === "none") return;
  bindConsentListener();
  if (MEASUREMENT_MODE === "session" && !consented) return;
  if (SERVER_ONLY_EVENT_NAMES.has(name)) return; // never sent from the page
  if (!EVENT_NAME.test(name)) return;

  const path = window.location.pathname;

  // 1. Window buffer, on preview and production.
  const w = window as ShipsiteWindow;
  const buffer = Array.isArray(w.__shipsiteEvents) ? w.__shipsiteEvents : [];
  buffer.push({ name, path, at: new Date().toISOString() });
  w.__shipsiteEvents = buffer;

  // 2. Every analytics platform the page loads — production builds only.
  fanOutToVendors(name, props);

  // 3. The site's own record — production builds, preview deploys included.
  if (IS_PRODUCTION_BUILD) postToWorker(name, path, props);
}
