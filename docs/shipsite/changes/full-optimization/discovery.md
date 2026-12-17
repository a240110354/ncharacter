# Full Optimization — Discovery Report

Task: task_32fac836cebc4f23b323
Pinned base commit: 6c3e8768a949774e573bc8fd4e32917c90520f4f
Production host: ncharacter.online (deployment mode: unknown / not recorded)

## 1. Repository state

The repository is effectively empty:

- **README.md** — the only tracked file, containing the literal text `123`. No documentation value.
- **No framework**: no `package.json`, no lockfile, no `node_modules` manifest, no dependency declarations of any kind.
- **No entrypoints**: no `src/**`, `app/**`, or `pages/**` directories. There is no `index.html`, no server entry, no routing.
- **No static assets**: no `public/**` content.
- **No build configuration**: no `config/**`, no bundler config, no CI workflows, no framework config (`next.config.*`, `vite.config.*`, `astro.config.*`, etc.).
- **No deployment wiring**: nothing in the repo indicates how ncharacter.online is currently served (static host, SSR platform, CDN proxy, or manual upload). Deployment is handled by Shipsite outside the repository; the current mode is unrecorded and must be confirmed with the owner before any build pipeline is committed.

Conclusion: there is no site to optimize yet. Any optimization work starts from a scaffold.

## 2. Missing entrypoints and pages

The owner's change requests the full site plus inner pages (pricing, etc.). Required once a framework is chosen:

| Artifact | Purpose |
| --- | --- |
| Home page (`/`) | Landing content for ncharacter.online |
| Pricing page (`/pricing`) | Explicitly requested inner page |
| Additional inner pages | e.g. `/about`, `/features`, `/contact`, `/legal/privacy`, `/legal/terms` — confirm exact list with owner |
| Global layout | Shared header/footer, navigation that "closes the loop" (every page reachable, no dead links) |
| 404 page | Proper not-found handling |
| SEO metadata | Per-page titles/descriptions, sitemap, robots.txt |
| Assets | Logo, favicon, imagery |

## 3. Framework scaffold decision (must be made before implementation)

Options, in order of fit for a small marketing site with one LLM-backed feature:

1. **Astro or plain static + a thin serverless function** — best if the LLM feature can live behind a single API endpoint; smallest build surface, cheapest hosting.
2. **Next.js** — best if more interactive/SSR features are expected; heavier but standard.
3. **Vite + vanilla/SPA** — viable but weakest for SEO of inner pages.

Recommended: option 1 or 2. Whichever is chosen, the scaffold must add: `package.json` (deps + `build`/`dev` scripts), framework config, `src`/`pages` tree, and CI workflow so the repository's CI check can run.

## 4. LLM integration points (owner API key via secure card)

The owner supplies the LLM API key through a Shipsite secure card — it must **never** be committed to the repository. Integration shape:

- **Server-side proxy endpoint only** (e.g. `/api/llm` in the chosen framework, or a hosted function). Browser code never sees the key.
- The endpoint reads the key from an environment variable/secret injected by the platform (e.g. `LLM_API_KEY` / `OPENAI_API_KEY`). The secure card plugs in as that environment secret at deploy time — this is the exact plug-in point.
- Add a placeholder config module (e.g. `src/lib/llm.ts` / `.js`) that reads `process.env.LLM_API_KEY`, throws a clear error when unset, and calls the provider. Implementation task must wire provider, model name, and prompt as configurable values.
- Frontend calls only the proxy endpoint; add basic rate limiting / input length caps before release.
- Document the required secret name in the scaffold's README so the owner's card can be attached by Shipsite without code changes.

## 5. Close-the-loop checklist for the implementation plan

1. Scaffold framework + build config + CI (enables the repository CI check).
2. Build home + pricing + agreed inner pages with shared nav/footer and 404.
3. Add server-side LLM proxy reading the owner's key from the platform-injected environment secret; no key in code or config files.
4. Wire deployment to ncharacter.online preserving the existing target (Shipsite-managed; confirm deployment mode with owner before changing anything hosting-related).
5. Verify all internal links resolve, every page renders, and the LLM endpoint works with the injected key.

## 6. Open questions for the owner

- Exact inner-page list beyond pricing.
- Which LLM provider/model the key targets.
- How ncharacter.online is currently deployed (static vs SSR) — determines which frameworks are viable without changing hosting.

No application or configuration files were created or modified in this task, per its acceptance criteria.
