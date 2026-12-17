# ncharacter site

Minimal Next.js (App Router) site for ncharacter.online.

## Scripts

- `npm run dev` — local development server
- `npm run build` — production build (run by CI)
- `npm run start` — serve the production build

## Required environment secret

| Name | Purpose |
| --- | --- |
| `LLM_API_KEY` | Server-side key for the LLM proxy endpoint (planned `/api/llm`). |

- The value is supplied by the site owner via a Shipsite secure card and injected as an environment secret at deploy time.
- No key value is stored in this repository; server code reads it only from `process.env.LLM_API_KEY` at runtime, and it must never be exposed to client-side code.
- Documented here so the owner's secret card can be attached without code changes.

## CI

`.github/workflows/ci.yml` installs dependencies and runs `npm run build` on every push and pull request.

## Hosting

The deployment target is ncharacter.online (mode managed by Shipsite). The default Next.js output works on Node/SSR hosts; `next.config.mjs` documents how to enable static export if a purely static host is chosen instead.
