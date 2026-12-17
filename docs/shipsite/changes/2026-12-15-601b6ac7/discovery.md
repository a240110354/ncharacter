# Discovery — 2026-12-15 change 601b6ac7
Task: Map routing, page source and site tool entrypoints for `/ai-book-character-generator`
Pinned base commit: `685c2246e304c9b6c6de1aa3f80c090bd431e3bb` (current head of the default branch)
Production host: ncharacter.online (deployment handled by ShipSite; no deploy target info in repo)

## 1. Repository contents (complete inventory)

The repository snapshot contains exactly two files:

| Path | Content |
|---|---|
| `README.md` | the literal string `123` (12 characters — placeholder) |
| `.github/workflows/shipsite-check.yml` | ShipSite build-check / engineer-session / read-only-session CI workflow (refs `shipsite-link-1.8.97.tgz`, caches keyed on `package-lock.json`, `.next/cache`, `tsc.tsbuildinfo`) |

The workflow hints the site was historically Next.js (`.next/cache` cache path), but there is no `package.json`, no `next.config.*`, no `src/`, `app/`, `pages/`, `components/`, `content/` or `public/` directory in this snapshot. **The repository has no runnable site source at the pinned base.** The workflow references `repo/package-lock.json` and `repo/.next/cache` that do not exist yet.

## 2. Framework and routing

- **Cannot be confirmed from source.** No `package.json`, no framework config, no route files exist in the snapshot.
- Best available signal: the ShipSite CI caches `.next/cache`, `tsc.tsbuildinfo` and `ruler-routes.json` under the repo root, which is consistent with a **Next.js (App or Pages Router) project** that was previously present or is expected. Routing in that case would be file-based (`app/ai-book-character-generator/page.tsx` or `pages/ai-book-character-generator.tsx`).
- Commit `601b6ac7` named by this Change is not readable from the repository (GitHub API: "No commit found for SHA"), so no prior version of the page can be inspected.

## 3. `/ai-book-character-generator` page source

- **The page does not exist in the bound repo.** No file renders this route; there is nothing to edit, and the reported problems (363 words, two headings duplicated from the homepage) cannot be verified against source.
- Exact editable path **cannot be named** until site source exists. If the site is rebuilt as Next.js, the conventional path is `app/ai-book-character-generator/page.tsx` (App Router) with shared layout at `app/layout.tsx` and global styles at `app/globals.css`. These are proposals only, not findings.

## 4. Interactive character-extraction tool

- **No tool implementation exists in the repo** — no paste-a-passage input, no per-trait source-quote extraction, no editable profile, no four-portrait-direction comparison, no downloadable character sheet, and no client-side logic of any kind (no JS/TS source at all).
- Conclusion: the tool **must be built on the page itself** (client component embedded at the `/ai-book-character-generator` route). There is no existing site tool to link to, so a "clear link path" handoff is impossible; the Change requirement "tool on this page if possible, else one clear way to it" resolves to building it on-page.
- Suggested shape for the next implementation Task: a single client component with (a) passage textarea, (b) trait-by-trait extraction list where each extracted feature carries its source quote, (c) editable character profile fields, (d) four portrait-direction prompt variants, (e) download of the character sheet (client-generated file, e.g. text/JSON). No backend required.

## 5. Plan / price contract

- **No plan configuration or price contract exists in the repo** (no `content/plans.*`, no pricing module, no API contract). The Change's rule "where a price shows, render from the site's plan contract" can only be satisfied by the page showing **no price at all** — which is also the stated requirement ("No paywall, price or upgrade offer of its own"). Price rendering is out of scope until a plan contract source is introduced.

## 6. Current page state (word count, duplicated headings, metadata)

- Unverifiable from the repository: the page source is absent, so the reported 363-word count, the two homepage-duplicated headings, and current metadata cannot be located or quoted. The rework Task should treat the acceptance criterion "duplicate homepage headings removed" as satisfied by writing an entirely new, independent page (all eight section headings unique to this page).

## 7. Proposed section order mapping (eight required sections, in order)

1. 角色生成工具（首屏即是） — embedded client tool, first screen
2. 从一段真实描写到角色档案的完整示例 — worked example
3. 什么样的描写最容易出好结果 — input guidance
4. 证据与推断：每个特征都回指原文 — evidence-vs-inference explanation (mirrors tool behavior)
5. 四张肖像方向怎么选 — the four portrait directions explained
6. 通用AI绘图提示词和角色档案的差别 — prompt-vs-profile contrast
7. 常见问题 — FAQ (natural keyword carry: ai novel character generator, book character creator, ai book character generator, novel character generator)
8. 把你的段落交给工具 — closing CTA back to the on-page tool

## 8. Blocker / recovery

This discovery Task's own acceptance asks it to "name the exact editable file paths" — none exist because the repo carries no site source. Everything the rework needs (page, tool, styles, plan contract) must be **created**, not edited. The next plan should:
1. Either recover the real site source (it may live outside this snapshot or in an unpushed branch — commit `601b6ac7` is unreadable, which suggests the site source was never in this repo's default branch), or
2. Scaffold the site (Next.js given the CI cache hints), create the `/ai-book-character-generator` route with the eight sections and the embedded tool, and add only site-level styling needed for that page.
