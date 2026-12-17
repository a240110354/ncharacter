# Discovery — production statistics (Plausible, GA4, site_events) for ncharacter.online

Task: task_b886a0e86b8b444dbb92 · read-only analysis
Pinned base commit: `685c2246e304c9b6c6de1aa3f80c090bd431e3bb` (head of the default branch)
Read scope used: `**` (the whole repository), plus the named globs `wrangler.jsonc`, `wrangler.toml`, `migrations/**`, `src/app/layout.tsx`, `docs/owner-accounts.md`

## 1. Complete repository inventory

The snapshot at the pinned commit contains exactly two files, both read in full:

1. `README.md` — content is the literal text `123`.
2. `.github/workflows/shipsite-check.yml` — ShipSite's generic CI workflow (build check, engineer session, read-only session). It references `package-lock.json` and `.next/cache`, neither of which exists in this snapshot.

Nothing else exists. Concretely absent: `package.json`, `next.config.*`, `app/`, `src/app/`, `pages/`, `public/`, `lib/`, `components/`, `worker/`, `functions/`, `wrangler.jsonc`, `wrangler.toml`, `migrations/`, `_headers`, `_routes.json`, `docs/owner-accounts.md`, `lib/site-config.json`.

**Key finding:** the source that serves the live site ncharacter.online is not present in this snapshot. Every target of the parent Change — root layout, analytics ids store, CSP, events Worker + D1 binding, migration — must be created here, or the real site source must be laid over this snapshot before the implementation plan runs. Deployment mode is recorded as "unknown", so repository evidence alone cannot name the live Worker that owns `ncharacter.online/api/*`.

## 2. Findings per required area

### 2.1 Rendering entrypoint / root layout
- Current: **absent** — no Next.js app dir (`app/` or `src/app/`), no Pages Router (`pages/`), no Vite entry (`index.html`, `src/main.*`), no other framework entrypoint.
- Proposed exact path: `src/app/layout.tsx` (Next.js App Router; the Change's own vocabulary — "layout", `NEXT_PUBLIC_BUILD_ENV`, a `"use client"` component — matches this convention).

### 2.2 Settings source for analyticsTags
- Current: **absent** — no `lib/site-config.json` (the Change confirms Shipsite manages none here) and no settings store, privacy module or constants file anywhere in the snapshot.
- Proposed exact path: `src/lib/site-settings.ts` — the site's own settings module, exporting one `siteSettings` object holding the ids exactly as supplied: `"ga4": "G-T2731FX3W5"`, `"clarity": "zta6xxw3j3"`, `"plausible": { "src": "https://plausible.shipsolo.io/js/script.js", "domain": "ncharacter.online" }`. No `gtm` and no `cloudflare` beacon token are supplied, so those two vendors stay unconfigured. Consumed by direct import; no settings API and no runtime fetch.

### 2.3 Production CSP
- Current: **absent** — no `next.config.*` headers, no `middleware.*`, no `public/_headers`, no Worker that could set a CSP.
- Proposed exact path: `next.config.ts`, an `async headers()` rule applying the CSP to all routes, with the analytics hosts added for production builds. Hosts to allow for the configured tags: `www.googletagmanager.com`, `plausible.shipsolo.io`, `static.cloudflareinsights.com` and `cloudflareinsights.com`, `www.clarity.ms`, `www.google-analytics.com` — across `script-src`, `connect-src`, `img-src`, and `frame-src` (GTM iframe) as applicable. With no GTM/beacon token configured, only the GA4, Plausible and Clarity hosts are strictly required today, but allowing the Cloudflare beacon host keeps the door open if the owner later supplies a token.

### 2.4 Worker owning `<domain>/api/*` and its D1 binding
- Current: **absent** — there is no `wrangler.jsonc` and no `wrangler.toml` anywhere, so this repository configures no Worker and binds no D1 database. Why the live `POST /api/_site/events` answers 404 cannot be determined from repository evidence; it is consistent with either "no Worker route exists" or "a Worker without that route exists". Resolving which live service owns `ncharacter.online/api/*` needs the owner's Cloudflare account (routes list), not more repo reads.
- Proposed exact paths, following the Change's rule since no other Worker is visible here:
  - `wrangler.jsonc` (create): `routes: [{ "pattern": "ncharacter.online/api/_site/*", "zone_name": "ncharacter.online" }]` — the more-specific route the Change names, so it cannot clash with whatever serves the rest of the domain; `d1_databases: [{ "binding": "DB", "database_name": "ncharacter-events", "database_id": "00000000-0000-0000-0000-000000000000" }]` (placeholder id per the Change; the deploy agent finds-or-creates the real database of that name in the owner's account); `main: "src/worker/index.ts"`. The binding must never be left out or removed to get a deploy through.
  - `src/worker/index.ts` (create): owns `POST /api/_site/events`. Validates `name` against `^[a-z][a-z0-9_]{1,39}$`; generates `id` as `"evt_"` + 16 lowercase hex; stores `path`, JSON-stringified `props`, its own ISO `occurred_at`, and `sid` exactly as sent (empty in aggregate mode); marks `props.probe = 1` when an `x-shipsite-probe` or `x-shipsite-qa-visit` header is present. Answers 400 for a body it refuses and never 404. Refuses the server-only names (`checkout_started`, `checkout_completed`, `purchase`, `refund`, `paid_task`, `checkout_expired`, `payment_failed`, `checkout_error`) with 400 and stores nothing. No cleanup trigger and no row deletion: the 90-day cleanup is a separate, owner-authorized task, never a side effect of an insert.

### 2.5 Migrations directory
- Current: **absent** — no migrations exist, so "beside its others" resolves to nothing; the first migration also creates the directory.
- Proposed exact path: `migrations/0001_shipsite_events.sql`, additive only:
  - `CREATE TABLE shipsite_events (id TEXT PRIMARY KEY, name TEXT, path TEXT, props TEXT, occurred_at TEXT, sid TEXT);`
  - `CREATE INDEX idx_shipsite_events_occurred_at ON shipsite_events (occurred_at);`
  - `CREATE INDEX idx_shipsite_events_sid ON shipsite_events (sid);`
  `sid` belongs in this initial CREATE because the database is new (the chain then replays cleanly from empty; no later ALTER and no backfilled CREATE). No deletion trigger.

### 2.6 NEXT_PUBLIC_BUILD_ENV at build/runtime
- Current: **not defined anywhere** — no build script, CI env or config in the snapshot sets it, so it is effectively unavailable today.
- Proposal: the analytics component gates on `process.env.NEXT_PUBLIC_BUILD_ENV === "production"` (Next.js inlines it at build time; unset means non-production, tags not appended). The implementation plan must confirm the deploy build sets it, or the live page will load no tags even after the code ships.

## 3. Proposed claim paths for the implementation plan

| Deliverable | Exact path (create) |
| --- | --- |
| Root layout mounting the analytics loader and the page_view mount once | `src/app/layout.tsx` |
| Analytics loader (`"use client"`, returns null, useEffect appends each configured tag on production builds only, vendor bootstrap as ordinary code, never script text) | `src/components/analytics-tags.tsx` |
| Settings module holding analyticsTags | `src/lib/site-settings.ts` |
| Production CSP | `next.config.ts` |
| Worker route pattern + D1 binding `DB` (database `ncharacter-events`, placeholder id) | `wrangler.jsonc` |
| Worker route `POST /api/_site/events` | `src/worker/index.ts` |
| `shipsite_events` migration (table + indexes, additive) | `migrations/0001_shipsite_events.sql` |
| Event helper `track(name, props)` + page_view entrance logic, consent/mode handling, probe flags, three-way fan-out (window buffer; gtag/plausible/clarity on production; POST /api/_site/events via sendBeacon/keepalive) | `src/lib/shipsite-events.ts` |
| page_view mount shim for every page (no kit files exist here to reuse) | `src/components/site-events.tsx` |

Vendor bootstrap to carry into `src/components/analytics-tags.tsx` (only the configured vendors; every URL in that file must come from this list or the config):
- GA4: init `window.dataLayer` / `window.gtag`, `gtag("js", new Date())`, `gtag("config", "G-T2731FX3W5")`, then src `https://www.googletagmanager.com/gtag/js?id=G-T2731FX3W5`.
- Plausible: src read from `analyticsTags.plausible.src` (never written into code) with `setAttribute("data-domain", "ncharacter.online")`.
- Clarity: `window.clarity` queue shim, then src `https://www.clarity.ms/tag/zta6xxw3j3`.
- GTM and the Cloudflare beacon are skipped: no `gtm` and no `cloudflare` key is configured for this site.

## 4. Open items the next plan cannot resolve from this repository

1. No site source exists at the pinned commit — the implementation plan either scaffolds the app + Worker here from scratch, or the real site source must be supplied to the snapshot first.
2. Ownership of the live `ncharacter.online/api/*` route (and any Worker already carrying a D1 binding) must be confirmed against the owner's Cloudflare account before adding the more-specific `ncharacter.online/api/_site/*` route, to avoid a route conflict.
3. `NEXT_PUBLIC_BUILD_ENV` must be set by the deploy build, or the production-gated analytics tags will not load.
4. `docs/owner-accounts.md` is not in the snapshot, so the plan text's "Events" section is the sole contract for the table shape and the reserved server-only event names.