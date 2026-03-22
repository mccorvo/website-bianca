# Website_Bianca Architecture

## Chosen Stack

- Next.js App Router with TypeScript for route ownership, static page composition, and clean future delegation.
- Tailwind CSS for shared tokens, spacing, and responsive scaffolding without tying the rebuild to Squarespace markup.
- ESLint for baseline code quality.
- Local static assets served from `public/assets/bianca/`.

This repository did not contain an existing application stack, only the reference package and reports, so a fresh Next.js foundation is the most maintainable path.

## Route Map

- `/` Home
- `/about` About
- `/gallery` Gallery
- `/private-events` Private Events
- `/contact` Contact

Excluded for Phase 1:

- `/studio`
- `/cart`
- hidden or private Squarespace behavior

## Shared Layout Model

- Global layout in `src/app/layout.tsx` provides metadata, skip link, header, main region, and footer.
- Header is a minimal text-brand shell with primary navigation.
- Footer repeats the public navigation and includes the credential line `LRSM BA (Hons) IGP`.
- Shared design primitives live under `src/components/layout/` and `src/components/primitives/`.
- Route files remain thin and render feature entrypoints from `src/features/`.

## Data and Content Model

- `reference/bvo_assets/reports/asset_manifest.json` is the canonical metadata source.
- `src/content/assets.ts` imports the manifest and normalizes it into typed `AssetRecord` objects.
- `src/content/site.ts` contains navigation, footer structure, metadata defaults, and static site-level settings.
- Page content files under `src/content/` store only page structure and copy blocks, with missing prose marked as placeholder content.
- Pages reference `assetId` keys rather than hardcoded image paths.

### Core Types

- `SiteConfig`
- `NavItem`
- `AssetRecord`
- `CopyBlock`
- `HomePageContent`
- `AboutPageContent`
- `GalleryPageContent`
- `PrivateEventsPageContent`
- `ContactPageContent`

## Asset Strategy

- `reference/bvo_assets/` is the immutable extracted source package.
- `scripts/sync-reference-assets.py` mirrors files from `reference/bvo_assets/` into `public/assets/bianca/`.
- Runtime pages use only `/assets/bianca/...` paths.
- Asset IDs, labels, credits, page associations, and source URLs are preserved from the manifest.
- Alt text defaults to manifest labels until manually refined later.

## Form Strategy

- Contact form is backend-agnostic in Phase 1.
- `src/lib/validation/contact.ts` defines the typed client-side validation stub.
- `src/components/forms/contact-form.tsx` renders accessible labels, required states, inline errors, and a non-submitting success state.
- Form field set preserves the observed public structure:
  - Name
  - First Name
  - Last Name
  - Email
  - Phone
  - Message

## Accessibility Baseline

- Semantic landmarks with header, nav, main, footer, and section headings.
- Skip link and keyboard-visible focus states.
- No dead links in public navigation.
- Form labels and errors associated via `aria-describedby`.
- Decorative or content images use explicit alt strings derived from manifest labels.

## Performance Baseline

- Static local assets only.
- Use Next.js `Image` with manifest dimensions to reduce layout shift.
- Keep route components thin and data-driven.
- Avoid platform scripts, remote fonts, and remote media dependencies in Phase 1.

## Assumptions

- Long-form prose is incomplete in the source package, so approved copy will be supplied later.
- `Studio` is intentionally omitted from active navigation because it resolves to a 404 in the source audit.
- The current environment may not provide a JavaScript runtime, so code verification may need a follow-up pass on a machine with Node installed.

## Non-Goals

- Reproducing hidden Squarespace platform behavior.
- Restoring `/studio`, `/cart`, or account/store flows.
- Final visual polish for every page in this architect thread.
- Inventing final marketing or biography copy not present in the local package.

