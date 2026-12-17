/**
 * POST /api/_site/events — the site's measurement record.
 *
 * The route owns every event the page reports: it validates the body,
 * inserts into shipsite_events through the Worker's D1 binding and
 * answers 400 for bodies it refuses — never 404. The server-only
 * payment names are refused with 400 and store nothing: only the
 * Worker's own checkout and webhook code writes those (with "evs_"
 * ids). No deletion trigger and no cleanup runs on insert; removing
 * rows older than 90 days needs the owner's explicit authorization in
 * a separate change.
 */

export interface Env {
  /** Conventional D1 binding name (wrangler d1_databases binding). */
  DB?: D1Binding;
  /** Any other binding name the site's Worker already uses. */
  [key: string]: unknown;
}

/** Minimal structural type for a D1 database binding. */
interface D1Binding {
  prepare(query: string): {
    bind(...values: unknown[]): { run(): Promise<unknown> };
  };
}

const EVENT_NAME = /^[a-z][a-z0-9_]{1,39}$/;

/** Names only the Worker's own payment code may write. */
const SERVER_ONLY_NAMES: ReadonlySet<string> = new Set([
  "checkout_started",
  "checkout_completed",
  "purchase",
  "refund",
  "paid_task",
  "checkout_expired",
  "payment_failed",
  "checkout_error",
]);

const EVENTS_PATH = "/api/_site/events";

interface EventRow {
  id: string;
  name: string;
  path: string;
  props: string;
  occurred_at: string;
  sid: string;
}

function json(data: unknown, status: number): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function badRequest(message: string): Response {
  return json({ error: message }, 400);
}

/** "evt_" + 16 lowercase hex characters. */
function newEventId(): string {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  let hex = "";
  for (let i = 0; i < bytes.length; i += 1) {
    hex += bytes[i].toString(16).padStart(2, "0");
  }
  return `evt_${hex}`;
}

function isD1Binding(value: unknown): value is D1Binding {
  return (
    typeof value === "object" &&
    value !== null &&
    typeof (value as { prepare?: unknown }).prepare === "function"
  );
}

/**
 * The site's Worker already binds a D1 database; use it whatever the
 * binding is called — "DB" first, then any other D1-shaped binding.
 */
function findD1(env: Env): D1Binding | null {
  const bindings = env as Record<string, unknown>;
  const preferred = ["DB", "D1", "D1_DB", "DATABASE", "DB_EVENTS", "EVENTS_DB"];
  for (let i = 0; i < preferred.length; i += 1) {
    const value = bindings[preferred[i]];
    if (isD1Binding(value)) return value;
  }
  for (const key of Object.keys(bindings)) {
    const value = bindings[key];
    if (isD1Binding(value)) return value;
  }
  return null;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname !== EVENTS_PATH) {
      return json({ error: "not_found" }, 404);
    }
    if (request.method !== "POST") {
      return json({ error: "method_not_allowed" }, 405);
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return badRequest("body must be valid JSON");
    }
    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return badRequest("body must be a JSON object");
    }

    const record = body as Record<string, unknown>;
    const name = record.name;
    const props = record.props;

    if (typeof name !== "string" || !EVENT_NAME.test(name)) {
      return badRequest("invalid event name");
    }
    if (SERVER_ONLY_NAMES.has(name)) {
      // A browser can send anything; a payment the page reported is no
      // payment. Refuse without storing.
      return badRequest("reserved event name");
    }
    if (
      props !== undefined &&
      (typeof props !== "object" || props === null || Array.isArray(props))
    ) {
      return badRequest("props must be a JSON object");
    }

    const eventProps: Record<string, unknown> =
      props !== undefined ? (props as Record<string, unknown>) : {};
    if (
      request.headers.has("x-shipsite-probe") ||
      request.headers.has("x-shipsite-qa-visit")
    ) {
      eventProps.probe = 1;
    }

    const row: EventRow = {
      id: newEventId(),
      name,
      path: typeof record.path === "string" ? record.path : "",
      props: JSON.stringify(eventProps),
      occurred_at: new Date().toISOString(),
      sid: typeof record.sid === "string" ? record.sid : "",
    };

    const db = findD1(env);
    if (!db) {
      // The Worker binds no D1 database. Never answer 404 for the route.
      return json({ error: "d1 binding missing" }, 500);
    }

    try {
      await db
        .prepare(
          "INSERT INTO shipsite_events (id, name, path, props, occurred_at, sid) VALUES (?1, ?2, ?3, ?4, ?5, ?6)",
        )
        .bind(row.id, row.name, row.path, row.props, row.occurred_at, row.sid)
        .run();
    } catch {
      return json({ error: "insert failed" }, 500);
    }

    return json({ ok: true }, 200);
  },
};
