// Shipsite event ingest for ncharacter.online.
//
// Owns POST /api/_site/events. Every accepted event becomes exactly one row
// in the D1 database bound as DB (table shipsite_events, migration
// 0001_shipsite_events.sql). Bodies the route refuses are answered with 400
// — never 404 — and store nothing. This route never deletes anything: the
// 90-day cleanup is a separate job that needs the owner's explicit
// authorization, never a side effect of an insert.

interface D1PreparedStatement {
  bind(...values: unknown[]): { run(): Promise<{ success: boolean }> };
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

export interface Env {
  /** D1 database holding shipsite_events (d1_databases binding in the wrangler config). */
  DB?: D1Database;
}

const EVENT_NAME = /^[a-z][a-z0-9_]{1,39}$/;

// Server-only names: written by the Worker itself (checkout route, payment
// webhook) with "evs_" ids. The browser-facing route refuses them so a page
// can never fabricate a payment.
const SERVER_ONLY_NAMES = new Set([
  "checkout_started",
  "checkout_completed",
  "purchase",
  "refund",
  "paid_task",
  "checkout_expired",
  "payment_failed",
  "checkout_error",
]);

// The kit sends a few short props; refuse anything bigger rather than
// storing unbounded bodies.
const MAX_BODY_LENGTH = 64 * 1024;
const MAX_PROPS_LENGTH = 2048;

function json(status: number, body: Record<string, unknown>): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function refused(code: string): Response {
  return json(400, { error: code });
}

// "evt_" + 16 lowercase hex characters.
function newEventId(): string {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  let hex = "";
  for (const byte of bytes) {
    hex += byte.toString(16).padStart(2, "0");
  }
  return `evt_${hex}`;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);

    if (pathname !== "/api/_site/events") {
      return json(404, { error: "not_found" });
    }

    if (request.method !== "POST") {
      return json(405, { error: "method_not_allowed" });
    }

    const raw = await request.text();
    if (raw.length > MAX_BODY_LENGTH) {
      return refused("body_too_large");
    }

    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      return refused("invalid_json");
    }

    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return refused("invalid_body");
    }

    const event = body as Record<string, unknown>;

    const name = typeof event.name === "string" ? event.name : "";
    if (!EVENT_NAME.test(name)) {
      return refused("invalid_name");
    }
    if (SERVER_ONLY_NAMES.has(name)) {
      return refused("reserved_name");
    }

    const path = typeof event.path === "string" ? event.path : "";
    const sid = typeof event.sid === "string" ? event.sid : "";

    const props: Record<string, unknown> =
      typeof event.props === "object" && event.props !== null && !Array.isArray(event.props)
        ? { ...(event.props as Record<string, unknown>) }
        : {};
    if (request.headers.has("x-shipsite-probe") || request.headers.has("x-shipsite-qa-visit")) {
      props.probe = 1;
    }

    let propsText: string;
    try {
      propsText = JSON.stringify(props);
    } catch {
      return refused("invalid_props");
    }
    if (propsText.length > MAX_PROPS_LENGTH) {
      return refused("props_too_large");
    }

    const db = env.DB;
    if (!db) {
      return json(500, { error: "d1_not_bound" });
    }

    try {
      await db
        .prepare(
          "INSERT INTO shipsite_events (id, name, path, props, occurred_at, sid) VALUES (?, ?, ?, ?, ?, ?)"
        )
        .bind(newEventId(), name, path, propsText, new Date().toISOString(), sid)
        .run();
    } catch {
      return json(500, { error: "insert_failed" });
    }

    return json(200, { ok: true });
  },
};
