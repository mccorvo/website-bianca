# Phase 1 Taskboard

## Ordered Phases

1. Reference extraction and asset sync
2. Repo bootstrap and shared shell
3. Typed content model and asset registry
4. Route scaffolding and page feature placeholders
5. Gallery and form component baselines
6. QA, performance, and accessibility sweep

## Dependencies

- Asset sync depends on extracting `reference/bvo_assets/`.
- Page features depend on the shared layout primitives and typed content modules.
- Gallery implementation depends on the asset registry.
- Contact UI depends on the validation stub.
- QA/polish depends on all route work being merged.

## File Ownership Boundaries

- Shared shell owners: `src/app/layout.tsx`, `src/app/globals.css`, `src/components/layout/**`, `src/components/primitives/**`
- Content/data owners: `src/types/content.ts`, `src/content/**`, `src/lib/asset-registry.ts`, `src/lib/validation/contact.ts`, `scripts/sync-reference-assets.py`
- Page implementation owners:
  - Home/About: `src/features/home/**`, `src/features/about/**`, `src/app/page.tsx`, `src/app/about/page.tsx`
  - Gallery: `src/features/gallery/**`, `src/app/gallery/page.tsx`, `src/components/gallery/**`
  - Private Events/Contact: `src/features/private-events/**`, `src/features/contact/**`, `src/app/private-events/page.tsx`, `src/app/contact/page.tsx`, `src/components/forms/**`
- QA owners can touch tests, metadata, and minor semantics/styles after page work lands.

## Risks and Edge Cases

- Missing final prose can lead to accidental invented copy unless every thread respects the placeholder model.
- `/studio` appears in source metadata but must remain excluded to avoid dead links.
- Image credits are incomplete for some assets and should remain nullable.
- No JavaScript runtime is currently available in this environment, so verification may be deferred.
- Gallery layout should remain data-driven so later image swaps do not require component edits.

## Definition of Done by Phase

### Phase 1

- Reference bundle extracted.
- Runtime asset sync path created.
- Docs written.
- Shared scaffold, content model, registry, and route placeholders present.

### Phase 2

- Shared shell is responsive, accessible, and stable across all public routes.
- Nav and footer match the approved route set.

### Phase 3

- Content files and asset registry fully drive page composition without duplicate metadata.
- Placeholder copy blocks clearly identify missing canonical prose.

### Phase 4

- Each route renders semantic structure using local assets only.
- No page imports remote media or depends on Squarespace markup assumptions.

### Phase 5

- Gallery is editable from one data source.
- Contact form validates required fields client-side and exposes accessible errors.

### Phase 6

- Lint, typecheck, build, accessibility checks, and navigation smoke tests pass on a machine with Node available.

