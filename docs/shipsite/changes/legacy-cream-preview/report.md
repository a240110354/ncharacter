# Discovery Report — Legacy Cream Preview (衬线标题＋砖红按钮＋文字→档案→肖像)

Base SHA: `7cf441a16cdeca30e36039e24b5575df766268ab` (head of default branch at audit time).

## 1. Actual stack and entrypoints found

- `README.md` — content is the literal placeholder text `123`. No documentation of any stack.
- `.github/workflows/shipsite-check.yml` — ShipSite's build check / engineer-session / read-only-session workflows.
- **No application source exists.** There is no `package.json`, no `index.html`, no `src/`, `app/`, or `pages/` directory, no `public/` assets, no lockfile, no router, no styles, no extraction/citation logic, and no image-generation code in the repository. The workflow's cache hints (`repo/.next/cache`, `tsc.tsbuildinfo`) suggest ShipSite's tooling anticipates a possible Next.js app, but nothing of the kind is present at this base commit.
- Therefore the change ("恢复旧版米白设计预览") is a **greenfield implementation inside this repo**, not a restoration of existing code. The prior plan's conclusion (only a workflow and README exist) is confirmed.

## 2. Stack choice and exact target file paths

Recommended stack: **static, dependency-free app** — plain HTML/CSS/JS served by ShipSite, since there is no framework to be compatible with and no build step to maintain. (A Next.js app is viable too; if the follow-up plan prefers Next.js, the file paths below map to `app/page.tsx`, `app/layout.tsx`, `app/globals.css`.)

Required files for palette, typography, and the Text → Profile → Image three-stage tool:

- `index.html` — route `/`; shell for the three-stage tool (1 Text, 2 Profile, 3 Image), English UI.
- `ai-book-character-generator/index.html` — preserved SEO route `/ai-book-character-generator`.
- `character-portrait-generator-for-writers/index.html` — preserved SEO route `/character-portrait-generator-for-writers`.
- `assets/styles.css` — design tokens and typography:
  - `--paper` / `--ivory`: cream background (米白底, e.g. `#F7F2E7` / `#FDFBF4`);
  - `--cinnabar`: brick-red primary button color (砖红, e.g. `#B5442E`);
  - generous whitespace scale; serif display headings via `font-family: Georgia, 'Times New Roman', 'Songti SC', serif`.
- `assets/app.js` — three-stage tool logic: paste text → editable profile (quotes vs inferences separated, missing fields never fabricated) → real image generation matched to the profile, with lock/reference handling.
- `public/` (or top-level `assets/`) for downloaded-evidence artifacts is produced at test time, not committed as fake results.

## 3. Preserving routes, canonical URLs, and preview noindex

- Keep exactly the three paths `/`, `/ai-book-character-generator`, `/character-portrait-generator-for-writers` (static directories with `index.html`).
- Each production-facing page keeps `<link rel="canonical" href="https://ncharacter.online/<path>">` verbatim.
- The preview deployment must be **noindex**: add `<meta name="robots" content="noindex, nofollow">` on the preview variant, or have ShipSite serve the preview with an `X-Robots-Tag: noindex` header. Since the repo has no deploy config here, the preview-hosting layer (ShipSite's separate preview) carries the noindex; do not change canonicals to preview URLs.
- Nothing in this change touches the production site, domain, or release branch; checks passing must not auto-merge or publish — owner manual review required.

## 4. Persistence, error handling, PNG character-card export

- **Same-browser refresh recovery:** persist the character state (pasted text, profile fields with quote/inference provenance, lock flags, generated portrait reference) in `localStorage` under a versioned key (e.g. `nc-legacy-preview-v1`). On load, restore and rehydrate all three stages; guard against JSON parse errors.
- **Lock standard image:** a per-character "locked" flag in the stored state so the reference image stays attached across edits and reloads.
- **Error handling (explicit English messages, no silent failures):**
  - empty input: inline message, generation disabled;
  - overlong input: character-count cap with clear truncation notice;
  - generation failure: retry affordance + message;
  - quota exhausted: distinct "quota used up" message.
  - In all blocked-generation states, manual profile editing, manual image upload, and export remain available.
- **PNG character-card export:** render card (portrait + profile + quote citations) to canvas and `canvas.toBlob` → `a[download]` `.png`; portrait download likewise from the real generated blob. Exported files are the test evidence — never present sample/placeholder images as real generation results.
- **Extraction/citation behavior:** because no existing extraction code exists at base, the plan defines it here: profile fields split into `quote` (verbatim substrings of the pasted text, stored with offsets) and `inference` (marked as inferred); fields with no textual basis are left empty with "not stated" — never fabricated.
- **Image generation:** requires an API integration chosen by the follow-up plan (e.g. an image model endpoint with a token supplied via ShipSite config, not committed to the repo). If generation is unavailable client-side without a key, implement a serverless/edge function or ShipSite-supported backend route and document the access requirement in the implementation task notes.

## 5. File-level implementation plan (claims/dependencies)

1. **Task A — shell & design system**
   - Files: `index.html`, `assets/styles.css` (new).
   - Claims: `index.html`, `assets/**`. Depends on nothing.
   - Tokens `--paper`, `--ivory`, `--cinnabar`; serif display headings; whitespace scale; three-stage layout; noindex meta on preview variant.
2. **Task B — SEO route pages**
   - Files: `ai-book-character-generator/index.html`, `character-portrait-generator-for-writers/index.html` (new).
   - Claims: `ai-book-character-generator/**`, `character-portrait-generator-for-writers/**`. Depends on A.
   - Canonical → `https://ncharacter.online` equivalents, same tool embed.
3. **Task C — extraction & editable profile**
   - Files: `assets/app.js` (new; or split `assets/extract.js`, `assets/profile.js`).
   - Claims: `assets/**`. Depends on A. Quote/inference separation, "not stated" for missing, localStorage persistence, empty/overlong validation.
4. **Task D — image generation, lock, exports**
   - Files: `assets/image.js` (or within `app.js`), optional backend route (e.g. `api/generate` — exact path confirmed against ShipSite backend support at implementation time).
   - Claims: `assets/**`, `api/**` (expand via scopeRequests if not writable). Depends on C. Real generation matched to profile, lock flag, PNG portrait + character-card download, manual upload fallback, failure/quota messages.
5. **Task E — end-to-end tests & evidence**
   - Two visibly different character descriptions + one with no appearance description; verify portrait matches profile, edits change output, lock persists, refresh restores, downloads produce real PNGs. Save actual artifacts and a test log under `docs/shipsite/changes/legacy-cream-preview/`. Never substitute example images for real results.

Acceptance mapping and owner-review gating are recorded in the change conversation; checks passing must not auto-merge or deploy.
