# ChatGPT task map

This file is a compact navigation layer for repository work. It does not replace `AGENTS.md`, `README.md`, `docs/`, tests or the implementation itself.

Use it to identify the smallest relevant source set before repository changes. Do not scan the whole repository when the task is clearly covered by one route below.

## Start here

For a repository change:

1. Read `AGENTS.md` for durable project rules.
2. Match the task to the closest route below.
3. Read the listed source-of-truth files plus the exact code and tests being changed.
4. Read `ROADMAP.md` when unfinished work, priorities or follow-up scope may matter.
5. Inspect recent relevant merged pull requests only when implementation history or design intent is needed.

Read `README.md` when setup, commands, CI, deployment or the project overview matters. Do not require it for every narrowly scoped implementation change.

For routine construction updates, use the smallest source set below and reuse already-read, unchanged content. After main advances, refresh only relevant changed files. Check for a PR already implementing the same request before creating another. Finish after successful required CI and automerge; post-merge checks and deployment are separate statuses. Follow `AGENTS.md` for the exceptions that require waiting further.

## Current UI and interaction

Start with:

- `src/components/current/`
- relevant `src/features/current/` modules
- relevant `src/styles/current-*.css`
- relevant `tests/e2e/current-*.spec.ts`
- `docs/ARCHITECTURE.md` when ownership boundaries matter

Before writing a visual Current change, inspect all CSS layers that can affect the target: component-scoped styles, Current route-level overrides and relevant responsive rules.

Also check when applicable:

- third-party custom-element `:defined` state
- fixed or global controls outside `.current-shell`
- desktop viewports around 1440, 1280 and 1024 px
- 390 px mobile behavior
- section-boundary behavior and horizontal overflow

Do not assume a source-level CSS declaration wins in the production bundle. Validate computed behavior when cascade order or specificity is part of the problem.

## Current data and Worker routes

Start with:

- `worker/index.ts`
- relevant handlers under `functions/api/current/`
- relevant modules under `src/features/current/`
- relevant Current component
- matching tests

Keep the browser/Worker boundary explicit. Use same-origin Worker routes when direct browser access is unsuitable because of CORS, credentials or source constraints.

For external sources, preserve bounded failure handling and source contracts. When parsing upstream HTML or feeds, prefer regression fixtures or contract checks when practical.

## Music library

Owner-only album-first Music lives at `/index/music/` (alias `/current/music/`) with an Index destination. Use `worker/music.ts` and `public/index/music/` for the established four tabs: Suggestions, Wishlist, Favorites, Vinyl. The existing verified Index session protects all catalogue, artwork and UI routes; data is stored in the separate `music/` prefix of the private R2 bucket. Never commit personal lists or listening history into the repository/static build. Import album candidates privately via the owner API, preserve selections and dismissals, and never infer ownership or favorites from listening or saved streaming albums. Wish and Fav are independent; marking a record owned removes it from Wishlist. Optional album `genres` are controlled, broad multi-label categories; imported genre metadata preserves all decisions and absent genres never overwrite existing labels. Filter genres across all four tabs; unclassified albums remain visible under All genres.

Suggestions supports explicit goals Right now / On vinyl / Discover. Goal-specific weights and bounded explicit feedback live only in the owner catalogue, never the static build. A standalone private JSON `recommendationProfile` import seeds history/recent, per-goal genre preferences and weak selected-title signals; none are implicit favorites, ownership or listening. Opening a streaming link is not evidence of listening. Do not rank explicit dismissals again or suggest already-owned records for vinyl acquisition. Optional `vinylEdition` is release-specific positive 1LP evidence only, not ownership or the owned pressing. Imports require matching album ID and identity and preserve existing fields/selections; missing evidence is unknown. A discrete badge, evidence link and verified-only filter across all four tabs expose the format. Before a classification model is imported, vinyl acquisition recommendations include familiar favorite candidates and explicit favorites that are not already owned, wished for or dismissed; verified 1LP evidence is then a ranking preference, not an exclusion of unknown formats. Do not infer disc count from duration. Music follows Movies' shuffle and reload rules: shuffle samples up to 12 albums from the entire active goal's eligible pool, without replacement; reroll avoids the prior draw if enough fresh albums exist, and shows up to two card rows. Stable per-load exploration varies curated recommendations between loads. The same browser tab restores its selected view on reload and keeps its suggestion goal, without writing album choices to the catalogue.

A standalone owner-only JSON `classificationModel` import optionally stores direct per-album goals (including an explicit none) and bounded future-title Now/Discover logistic models. The direct classification is authoritative for already-labelled albums; primary goals rank before secondary among labelled candidates, and an eligible unlabelled album can occupy one in five curated slots. In this mode On vinyl requires a direct acquisition label, verified 1LP evidence, and no existing ownership, wish or dismissal; pending pressing research and model-inferred acquisition are not recommendations. Discover still excludes explicitly listened or owned albums. Shuffle uses the same eligibility, and none of these classifications or predictions alter saved bookmarks, listening history, ownership, or dismissals. A model replacement must retain all previously labelled IDs. Raw labels, coefficients and user-specific predictions remain private, never static assets.

## Movies library

Use `src/features/movies/catalog.ts`, `src/features/movies/browser.ts`, `worker/movies.ts` and relevant tests for catalogue changes.

The owner's Movies views and shared shortlist exclude TV series, miniseries and episodes, including future IMDb/JSON imports. Feature-length TV movies and other non-series types keep their existing behavior. Existing series records may remain privately archived with their earlier decisions, but are not returned in the active catalogue. Never delete or edit the owner's IMDb source list just to implement a Movies display rule.

The owner-only Suggestions goal modes are Right now / Must-see / Discover. Keep recommendation profile and bounded explicit feedback private in the owner catalogue; private profile import is backward-compatible. Preserve existing IMDb watchlist/shortlist/watched actions, avoid resurrecting dismissed or watched titles, and keep Gizmo/shared payloads and behavior separate. Viewing an IMDb link is not a watched or rated event. A private Recommendation classification (JSON) import stores the owner's direct goal categories and bounded model predictions/parameters in the protected catalogue, never the static bundle or shared shortlist. The user's goal classification is a soft recommendation preference, not an exclusive category: every eligible unwatched Watchlist title receives a positive sampling weight in every goal, even when directly assigned to other goals or none. Direct positive labels increase weight without pinning cards; predictions and prior affinities remain weighted signals. Right now accommodates varied immediate viewing moods and uses a moderate fit-weighted draw; it is not shorthand for short or light entertainment. Must-see concentrates more strongly on goal fit (fourth-power weights with a positive floor), never a fixed list. Discover means an unexpected but relevant departure from actual recent habits, not an unrestricted random pick. A separate owner-only Recommendation novelty (JSON) import stores bounded smoothed watchlist/recent-viewing aggregate log ratios (45% genres, 30% genre pairs, 20% era, 5% runtime), reference distribution and per-title novelty percentiles from the latest rated feature-film sample, without replacing the private classifier or catalogue decisions. Discover combines 65% relative novelty with 35% estimated interest and mild direct-label adjustment; soften repeated primary genres, genre combinations and eras in the visible row. New-film metadata uses the same aggregate reference distribution; unknown metadata is neutral. Without the private novelty profile, keep the established weighted Discover fallback. Weighted discovery samples without replacement from the entire eligible pool; the 30-title roster is only a display limit, never a pre-ranking cutoff. Keep this distinction for other recommendation work whenever a goal is an intent rather than an explicitly requested eligibility constraint. Classification is separate from watching, shortlist and dismissal. Keep the recent four actually visible batches per goal/row in private browser session state (not catalogue writes), prefer never-seen or older items before repeating the latest screen, and keep each page-load roster stable while paging, filtering or loading artwork. The no-classifier discovery row retains newest-first ordering among equally fresh items. Preserve accepted interactions and do not reintroduce rejected UI options.

## Articles and editorial content

Start with:

- `docs/CONTENT.md`
- `src/content.config.ts`
- `src/content/post-template.md` for a new article
- the matching files under `src/content/posts/`

FI and EN are two language versions of the same article. Update both in the same change unless the user explicitly requests a language-specific exception.

Keep facts, argument, emphasis, source sets and image alt-text meaning aligned across languages.

## Protected private model and Layers

For the existing protected viewer, use this route before the general 3D route below.

Start with the smallest relevant set:

- Viewer integration and model loading: `src/pages/private-model/index.astro`.
- Visibility state and controls: `src/scripts/privateModelViewerState.ts`, `src/scripts/privateModelLayerHierarchyState.ts`, `src/scripts/privateModelLayersPresetControls.ts` and `src/styles/privateModelLayersPresetControls.css`.
- Scene application: `src/scripts/privateModelLayersRuntime.ts` and `src/scripts/privateModelLayerScopedPresentationBridge.ts`.
- Source classification: `src/scripts/privateModelBuildingPartLayerBindings.mjs`, `src/scripts/privateModelTechnicalSystemsLayers.ts` and the exact source profile they select. Furniture additions can have a separate `privateModelFurnitureLayerSourceProfile.mjs`.
- Matching `tests/unit/private-model-*.test.mjs` and `tests/e2e/private-model-*.spec.ts`. For CI selection, read `.github/scripts/select-browser-tests.sh` and the explicit Node test list in `.github/workflows/build-check.yml`.

Preserve these contracts:

- Identify the actual loaded source and verified published model. A newer local donor, filename or PR title does not establish a new active model.
- Bind classification and source cards to the exact SHA, internal scene, node/mesh identity and original parent path. Do not inherit bindings from another source or infer a physical category from appearance.
- Target and floor scope constrain visibility before layer choices. Layer changes and restore preserve the camera.
- Keep direct visible/ghost/hidden controls, independent branch commands, reversible materials and selection, and separate ceiling and roof behavior.
- Preserve C70/default, working model routes, authentication and sourceLinks.
- Coordinate ownership before changing shared source gates or the integration page. Reuse delivered source modules instead of writing another contributor's files in parallel.

For actual production proof, use the existing authenticated trusted-main `.github/workflows/d-view-regression.yml` path and its exact-source checks. Report required CI, source-only rendering, production WebGL and human review separately. A skipped private-source test or a local render is not production proof. Ordinary viewer maintenance does not create a new Animation Lab experiment.

## 3D and interactive graphics

Start with:

- `docs/ARCHITECTURE.md`
- `src/scripts/threeRuntime.ts`
- the relevant component or article graphic
- `src/pages/lab/index.astro` when adding a new animation or study
- matching interaction or browser tests

Project rules:

- interactive 3D orbit rotation is unrestricted by default
- new interactive animation studies also belong in Animation Lab
- architecture or cleanup work must not silently retune camera, geometry, material, morph, damping or animation parameters
- reuse the npm Three.js runtime rather than introducing separate CDN imports

## Shared UI, navigation and SEO

Start with the smallest relevant set among:

- `src/layouts/BaseLayout.astro`
- `src/components/SiteHeader.astro`
- `src/components/SiteInteractionLayer.astro`
- `src/styles/global.css`
- `src/config/site.ts`
- relevant files under `src/pages/`
- relevant browser tests
- `docs/ARCHITECTURE.md`

For SEO work, also inspect sitemap configuration, robots behavior and the exact route metadata involved.

## CI, tests and dependencies

Start with:

- `.github/workflows/build-check.yml` and `.github/scripts/select-browser-tests.sh`
- `package.json`
- `package-lock.json` when dependencies change
- `playwright.config.ts` when browser execution changes
- `AGENTS.md` and `README.md` when the validation contract changes
- the exact tests affected

Keep the active construction-phase fast path intentional. Do not broaden documentation-only or CSS-only validation exceptions casually.

The full Playwright suite remains post-merge validation. Pre-merge guards are selected by changed paths: domain-specific changes stay narrow, shared dependencies and unknown Current files use broader coverage, and changed existing browser specs run themselves. The script is the exact mapping; avoid duplicating its file inventory here.

## Documentation and roadmap

Use the established source of truth:

- `README.md` for setup, commands, CI, deployment and project overview
- `docs/ARCHITECTURE.md` for stable architecture and ownership boundaries
- `docs/CONTENT.md` for editorial workflow and publishing contracts
- `AGENTS.md` for durable repository work rules
- `ROADMAP.md` for unfinished development work
- pull request descriptions for compact implementation handoff
- code and tests for exact implementation behavior

Avoid duplicating exhaustive file inventories, test lists or chat history into prose.

## Visual one-pass checklist

Before the first write on a visually sensitive change, check the applicable items in one pass:

- target component markup and scoped CSS
- route-level or global overrides
- responsive breakpoints that touch the target
- custom-element or third-party loaded/defined state
- fixed overlays or controls outside the immediate component
- existing regressions and their covered viewports/states
- computed styles or geometry when cascade or layout behavior is the actual issue
- the owner's reported viewport or screenshot size, in addition to the standard viewports
- properties the owner has approved and designs the owner has rejected: an approval covers the property that was shown, not other properties or other breakpoints, and a rejected design must not return as a side effect

Prototype the layout at the target size before opening the pull request (for example by applying the CSS to the live page in a browser and measuring). Encode the owner's acceptance criterion as a measurable regression assertion, such as a minimum poster size or a maximum card count, not only an implementation by-product such as "the row fits". Report a visual change as done only after inspecting a screenshot at that size; tests, merge, deployment and visual approval are separate states.

Batch small changes that clearly belong to the same visual goal into one coherent pull request when they can be validated together.

