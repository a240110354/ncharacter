# ncharacter site

Minimal Next.js (App Router) site for ncharacter.online.

## Scripts

- `npm run dev` — local development server
- `npm run build` — production build (run by CI)
- `npm run start` — serve the production build

## Required environment secret

| Name | Purpose |
| --- | --- |
| `LLM_API_KEY` | Server-side key for the LLM proxy endpoint (`POST /api/llm`). |

- The value is supplied by the site owner via a Shipsite secure card and injected as an environment secret at deploy time.
- No key value is stored in this repository; server code reads it only from `process.env.LLM_API_KEY` at runtime, and it must never be exposed to client-side code.
- Documented here so the owner's secret card can be attached without code changes.

## LLM proxy endpoint

`POST /api/llm` is a server-side proxy. Implementation lives in `src/app/api/llm/route.ts` (JSON responses, input cap, rate limit) and `src/lib/llm.ts` (env key + provider/model/prompt config). `LLM_API_KEY` never reaches the browser, logs, or this repository.

Example request and response:

```json
{ "prompt": "Explain the pricing page in one sentence." }
```

```json
{ "text": "...", "model": "gpt-4o-mini" }
```

Example call:

```
curl -X POST https://ncharacter.online/api/llm -H "Content-Type: application/json" -d '{"prompt":"..."}'
```

Configuration is defined as constants with optional environment overrides:

| Setting | Env var | Default |
| --- | --- | --- |
| Provider (picks default base URL) | `LLM_PROVIDER` | `openai` (also `groq`, `openrouter`) |
| OpenAI-compatible base URL | `LLM_BASE_URL` | provider default (`https://api.openai.com/v1` for OpenAI) |
| Model | `LLM_MODEL` | `gpt-4o-mini` |
| System prompt | `LLM_DEFAULT_PROMPT` | site assistant default |
| Max prompt characters | `LLM_MAX_INPUT_CHARS` | `8000` |
| Requests per client per minute | `LLM_RATE_LIMIT` | `10` |

JSON error responses: `405` non-POST, `400` missing/invalid `prompt`, `413` prompt over the length cap, `429` rate limited, `500` `LLM_API_KEY` unset (clear message, no key material), `502` provider failure.

The rate limiter is in-memory per server instance: counters reset on restart or deploy, so it is a basic guard, not a distributed quota.

## CI

`.github/workflows/ci.yml` installs dependencies and runs `npm run build` on every push and pull request.

## Hosting

The deployment target is ncharacter.online (mode managed by Shipsite). The default Next.js output works on Node/SSR hosts; `next.config.mjs` documents how to enable static export if a purely static host is chosen instead.
