# Discovery: /character-portrait-generator-for-writers — strat-2026-12-17-633a10fe

Base SHA: 6c3e8768a949774e573bc8fd4e32917c90520f4f (current head of main).

## Blocker

The repository snapshot exposes only `README.md` (105 bytes, content `123`). No routing, page, layout, stylesheet, or tool source files are present in the snapshot, so none of the following can be determined from source:

1. Exact file paths for `/character-portrait-generator-for-writers` and its sibling generator page, or the shared layout/stylesheet they import.
2. The two headings currently duplicated across the sibling pages.
3. The in-page tool implementation (paste passage → sourced character profile → compare four style portrait candidates → download character reference sheet) and the anchor target for the "Back to the tool: paste your passage" hand-off link.
4. Where pricing renders from the site's plan contract.

## Required findings (to be filled once the full repository is readable)

- Page paths: UNKNOWN — needs the real repo snapshot (candidate globs: `pages/**`, `app/**`, `src/**`).
- Sibling generator path: UNKNOWN.
- Shared layout/stylesheet: UNKNOWN.
- Duplicated headings: UNKNOWN — must be extracted by diffing both pages' `<h1>`/`<h2>` sets.
- Tool interaction location: UNKNOWN — expected near the page component or a dedicated interactive module.
- Plan-contract price render path: UNKNOWN — the rework must not add any price, paywall, or upgrade offer; any shown price must keep rendering from the existing plan contract unchanged.

## Implementation contract (writable claims for the rework task)

- Writable: the exact page file for `/character-portrait-generator-for-writers` once located (readable as `**/*`).
- No writable claim should be needed on the sibling page, layout, or stylesheet if the rework only edits this page's content; if duplicate headings live in shared layout/components, the rework task must claim exactly those component paths.
- Insertion order for the six sections, after removing the two duplicated headings and keeping all other content and the tool hand-off:
  1. What an illustrator needs on a character sheet
  2. Fact vs inference: trace every trait back to your line
  3. From a finished draft vs from a series bible
  4. Check the sheet against your manuscript before sending it
  5. FAQ: rights to your draft, ensemble casts, locking a style
  6. Back to the tool: paste your passage (anchor link to the in-page tool section, preserving the existing tool interaction path: paste passage → generate sourced character profile → compare four style portrait candidates → download character reference sheet)

## Acceptance status

- `discovery.md exists and names exact paths` — NOT met; exact paths cannot be named from the current snapshot.
- `no price/paywall changes required` — TRUE by contract: the rework adds no pricing; existing plan-contract price render (path currently unlocatable) stays untouched.

## Recovery

Re-run this discovery task against a full repository snapshot (not README-only) or expand readable evidence to include the page sources under `**/*`. Then the rework task can execute from the filled-in contract above.
