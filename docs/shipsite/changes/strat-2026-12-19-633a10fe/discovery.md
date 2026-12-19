# Discovery — strat-2026-12-19-633a10fe

Task: locate the source and copy for `/character-portrait-generator-for-writers` and propose rewrites (headings no longer duplicated verbatim from the manuscript page; a portrait-page-specific example character replacing the shared Mara passage).

## Finding

**Blocker: the page source is not present in the pinned repository snapshot.**

- Pinned base commit: `da1bfe4e045ceb20f4b275820595d88125dea43f` (current head of the default branch).
- Matched file index contains only `README.md`; its entire content is `123` (105 bytes reported by the loader).
- No files matched the readable globs `src/**`, `app/**`, `pages/**`, `components/**`, `content/**`, or `public/**`.
- Therefore none of the following could be located in this snapshot:
  - the route entrypoint component for `/character-portrait-generator-for-writers`;
  - the heading `From manuscript detail to a usable visual reference.`;
  - the heading `Start with the words already on your page.`;
  - the shared Mara example passage;
  - the tool first-screen and four-step flow structure.

## What cannot be truthfully reported

Per acceptance, the report must name exact entrypoint file paths containing both duplicated headings and the Mara passage, confirm the first screen / four-step flow locations, and propose concrete replacement copy. Naming paths would require guessing, which the discovery task forbids. No proposed rewrites are given here for the same reason.

## Proposed next step

Re-run this discovery against a snapshot that actually contains the site source (e.g. confirm the correct repository/branch for the live site on ncharacter.online, or that the submodule/monorepo path hosting the pages is included in the readable globs). Once the page component is visible, the report can be completed and the implementation task (heading rewrites carrying `character portrait generator`, `portrait generator for writers`, `book character portrait`, plus a new example character) can proceed without touching the tool first screen or four-step flow.

## Stack / framework

Not determinable from the snapshot (no manifest, config, or source files present beyond README.md).
