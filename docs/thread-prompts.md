# Specialist Thread Prompts

## Thread A: Repo Bootstrap + Shared Shell

**Objective**

Finalize the project bootstrap and shared shell so every public route inherits the same layout, navigation, footer, focus treatment, and global tokens.

**Allowed to modify**

- `package.json`
- `tsconfig.json`
- `next.config.ts`
- `postcss.config.js`
- `tailwind.config.ts`
- `.eslintrc.json`
- `README.md`
- `src/app/layout.tsx`
- `src/app/globals.css`
- `src/components/layout/**`
- `src/components/primitives/**`
- thin route files under `src/app/**/page.tsx`

**Must not touch**

- `src/content/**`
- `src/features/**`
- `src/lib/asset-registry.ts`
- `src/lib/validation/contact.ts`
- `public/assets/**`
- `docs/**`

**Read first**

- `docs/architecture.md`
- `docs/taskboard.md`
- `reference/bvo_assets/reports/site_outline.md`

**Acceptance criteria**

- Shared shell is responsive and accessible.
- Skip link, header nav, main, and footer are present on every public route.
- Footer uses `LRSM BA (Hons) IGP`.
- Only active public routes appear in navigation.

**Handoff back to Architect**

- Report any shell-level constraints future page threads need to respect.
- List any config decisions that affect import paths, styling conventions, or metadata usage.

## Thread B: Data Model + Asset Registry + Content Files

**Objective**

Own the canonical content/data plumbing so all future page work reads from one typed source of truth.

**Allowed to modify**

- `reference/bvo_assets/**` only for extraction or asset-sync-related work
- `scripts/sync-reference-assets.py`
- `public/assets/bianca/**`
- `src/types/content.ts`
- `src/content/**`
- `src/lib/asset-registry.ts`
- `src/lib/validation/contact.ts`

**Must not touch**

- `src/components/layout/**`
- `src/components/primitives/**`
- `src/features/**`
- route files except for import fixes coordinated with Architect
- `docs/**`

**Read first**

- `docs/architecture.md`
- `docs/asset-map.md`
- `reference/bvo_assets/reports/asset_manifest.json`
- `reference/bvo_assets/reports/site_outline.md`

**Acceptance criteria**

- Asset IDs, labels, credits, and runtime paths all resolve from one registry.
- Home gallery preview derives from the same registry as the full gallery.
- Missing prose is stored as placeholders with explicit source/status metadata.
- Contact validation preserves the six observed fields.

**Handoff back to Architect**

- Note any metadata ambiguities or missing credits.
- Confirm whether any page modules need schema adjustments before page specialists begin.

## Thread C: Home + About Pages

**Objective**

Implement the Home and About routes using the shared shell and canonical content modules without inventing final copy.

**Allowed to modify**

- `src/app/page.tsx`
- `src/app/about/page.tsx`
- `src/features/home/**`
- `src/features/about/**`
- page-specific components used only by those features

**Must not touch**

- `src/content/**`
- `src/lib/asset-registry.ts`
- `src/features/gallery/**`
- `src/features/private-events/**`
- `src/features/contact/**`
- shared shell files
- `docs/**`

**Read first**

- `docs/architecture.md`
- `docs/asset-map.md`
- `src/content/home.ts`
- `src/content/about.ts`
- `src/lib/asset-registry.ts`

**Acceptance criteria**

- Home includes hero image, About Me excerpt area, Learn more CTA, and gallery preview.
- About includes `About Me`, long bio placeholder treatment, `PREVIOUS EXPERTISE`, and portrait image.
- All images are local and resolve from asset IDs.
- Placeholder copy remains clearly non-canonical.

**Handoff back to Architect**

- Report any reusable page patterns worth promoting into shared primitives.
- Flag any layout tension with the shell or data model.

## Thread D: Gallery Page + Reusable Gallery Components

**Objective**

Build the Gallery route and reusable gallery components with manifest-driven ordering, captions, and credits.

**Allowed to modify**

- `src/app/gallery/page.tsx`
- `src/features/gallery/**`
- `src/components/gallery/**`

**Must not touch**

- `src/content/**`
- `src/lib/asset-registry.ts`
- other route feature folders
- shared shell files
- `docs/**`

**Read first**

- `docs/architecture.md`
- `docs/asset-map.md`
- `src/content/gallery.ts`
- `src/lib/asset-registry.ts`

**Acceptance criteria**

- Gallery renders all ten images in manifest order.
- Captions and credits come from registry data, not duplicated hardcoded strings.
- Layout is responsive and keyboard-friendly.
- Components are reusable for homepage preview extension later if needed.

**Handoff back to Architect**

- Report any component APIs that other threads can reuse safely.
- Note any gaps in alt text or caption treatment needing content follow-up.

## Thread E: Private Events + Contact Page + Form UI

**Objective**

Implement the Private Events and Contact routes plus the accessible client-side form UI.

**Allowed to modify**

- `src/app/private-events/page.tsx`
- `src/app/contact/page.tsx`
- `src/features/private-events/**`
- `src/features/contact/**`
- `src/components/forms/**`

**Must not touch**

- `src/content/**`
- `src/lib/asset-registry.ts`
- home/about/gallery feature folders
- shared shell files
- `docs/**`

**Read first**

- `docs/architecture.md`
- `docs/asset-map.md`
- `src/content/private-events.ts`
- `src/content/contact.ts`
- `src/lib/validation/contact.ts`

**Acceptance criteria**

- Private Events includes the canonical heading, placeholder pitch copy, CTA to Contact, and local image.
- Contact includes the canonical heading, local portrait, and all six fields.
- Form validation is client-side only and exposes accessible inline errors.
- No backend or remote form dependency is introduced.

**Handoff back to Architect**

- Report any form API expectations a future backend integration should satisfy.
- Flag any UI changes that should be mirrored in shared field primitives later.

## Thread F: QA / Performance / Accessibility / Polish

**Objective**

Run a final quality pass after the page threads land, focusing on correctness, performance, and accessibility rather than structural rewrites.

**Allowed to modify**

- tests and QA files if added
- metadata exports
- minor semantics/style fixes across `src/app/**`, `src/components/**`, and `src/features/**`

**Must not touch**

- `src/content/**` copy payloads
- `src/types/content.ts`
- `src/lib/asset-registry.ts` unless fixing a verified defect approved by Architect
- `docs/thread-prompts.md`

**Read first**

- `docs/architecture.md`
- `docs/taskboard.md`
- all merged route/features

**Acceptance criteria**

- Lint, typecheck, and build pass on a machine with Node available.
- No dead links remain.
- Image loading, focus states, heading structure, and form accessibility are reviewed.
- Only small fixes are made; no large architectural divergence.

**Handoff back to Architect**

- Provide a punch list of residual issues, if any.
- Confirm readiness for content-finalization or deployment threads.

## Thread G: Homepage Hero Redesign

**Objective**

Redesign only the upper portion of the homepage so it feels more professional, cleaner, and more premium in an Apple-like direction. The new top section must use the hero photo well, place text on or with the image elegantly, and remove any feeling of duplicated navigation or repeated menu-like controls.

**Allowed to modify**

- `src/features/home/home-page.tsx`
- home-only presentational components under `src/features/home/**` if needed
- `src/content/home.ts` only if a tiny hero-specific support line is needed

**Must not touch**

- `src/app/layout.tsx`
- `src/components/layout/**`
- `src/components/primitives/**`
- `src/content/site.ts`
- `src/content/assets.ts`
- `src/lib/asset-registry.ts`
- any non-home route files
- `docs/**`

**Read first**

- `docs/architecture.md`
- `docs/asset-map.md`
- `src/features/home/home-page.tsx`
- `src/content/home.ts`
- `src/content/site.ts`

**Design direction**

- Keep the single real site navigation only in the global header.
- Do not create a second nav, submenu, pill-menu, or tag-row that reads like duplicated navigation.
- Make the top feel like one strong hero/banner, not two disconnected boxes.
- Use the existing `home_hero` image as the main visual anchor.
- Aim for premium restraint:
  - large clean typography
  - strong spacing
  - minimal copy
  - subtle overlay or glass treatment only if it improves clarity
  - no clutter
- The result should feel closer to a polished Apple-style landing hero than to a blog/editorial split layout.

**Acceptance criteria**

- Homepage top section is clearly improved and feels intentionally designed.
- There is no repeated menu effect inside the hero.
- The global header remains the only primary navigation.
- The hero works on desktop and mobile.
- Text remains readable over the image.
- The section still fits the Bianca von Oppell tone and does not become generic SaaS UI.
- The lower homepage sections should not be unnecessarily rewritten.

**Handoff back to Architect**

- Explain what was removed to eliminate the duplicated-menu feeling.
- Summarize the visual strategy in 3-5 lines.
- Flag any remaining content limitations caused by placeholder copy.

## Thread H: Usability Polish Pass

**Objective**

Improve public-site usability and perceived polish without changing the architecture, content model, route structure, or shared ownership boundaries. Focus only on the most visible UX issues currently hurting the experience.

**Allowed to modify**

- `src/components/primitives/copy-block-note.tsx`
- `src/components/forms/**`
- `src/components/layout/site-header.tsx`
- `src/components/layout/site-nav.tsx`
- `src/features/contact/contact-page.tsx`
- `src/components/gallery/**`
- `src/features/gallery/gallery-page.tsx`
- small supporting CSS in `src/app/globals.css` only if needed

**Must not touch**

- `src/app/layout.tsx`
- `src/content/**`
- `src/lib/asset-registry.ts`
- `src/types/content.ts`
- `src/features/home/**`
- `src/features/about/**`
- `src/features/private-events/**`
- `docs/**` except this prompt file if absolutely necessary

**Read first**

- `docs/architecture.md`
- `docs/taskboard.md`
- `src/components/primitives/copy-block-note.tsx`
- `src/components/forms/contact-form.tsx`
- `src/features/contact/contact-page.tsx`
- `src/components/layout/site-header.tsx`
- `src/components/layout/site-nav.tsx`
- `src/components/gallery/gallery-card.tsx`
- `src/components/gallery/gallery-grid.tsx`
- `src/features/gallery/gallery-page.tsx`

**Problems to solve**

- The public UI still exposes internal placeholder/canonical source messaging that makes the site feel unfinished.
- The contact form currently shows a success-style message even though no backend submission exists yet.
- The sticky header navigation should be more comfortable and compact on small screens.
- The gallery is visually fine but not yet pleasant to explore in a richer way.

**Implementation direction**

- Keep architecture intact. This is a polish pass, not a rewrite.
- Remove or soften internal-facing copy labels from the public UI.
- Make the contact form honest:
  - do not imply that a message was sent if it was not
  - preserve client-side validation
  - if needed, use a clearly worded non-submission notice
- Improve mobile navigation ergonomics without introducing a second navigation system or breaking desktop behavior.
- Improve gallery usability in a lightweight way:
  - preferred direction is click-to-expand or modal/lightbox behavior
  - keep it accessible and keyboard-friendly
  - do not introduce heavy dependencies
- Preserve the site’s elegant tone; avoid generic SaaS patterns.

**Acceptance criteria**

- No public-facing “Placeholder copy”, “Canonical copy”, or source-provenance labels remain visible in the rendered UI.
- Contact form does not mislead users into thinking a submission happened.
- Header/nav feels cleaner on mobile and remains accessible.
- Gallery interaction is more usable than a static grid alone.
- No architecture-level files or content schema are changed.

**Handoff back to Architect**

- Summarize each usability issue you addressed.
- Call out any tradeoffs or deferred items.
- List any places where real final copy or backend wiring is still required.

## Thread I: About Cleanup

**Objective**

Clean up the About page placeholder presentation properly by fixing the About-specific component directly, so the site no longer relies on a CSS workaround to hide internal provenance labels.

**Allowed to modify**

- `src/features/about/about-copy-panel.tsx`
- `src/app/globals.css` only to remove the temporary workaround if it becomes unnecessary

**Must not touch**

- `src/content/**`
- `src/types/content.ts`
- `src/components/primitives/copy-block-note.tsx`
- `src/features/home/**`
- `src/features/contact/**`
- `src/features/gallery/**`
- `src/features/private-events/**`
- `src/components/layout/**`
- `docs/**` except this prompt file if absolutely necessary

**Read first**

- `docs/architecture.md`
- `src/features/about/about-copy-panel.tsx`
- `src/app/globals.css`
- `src/content/about.ts`

**Problem to solve**

- The About page still depends on a CSS selector hack in `globals.css` to hide internal “Placeholder copy / Canonical copy / source” labels rendered by `about-copy-panel.tsx`.

**Implementation direction**

- Fix the issue at the component level, not with global CSS tricks.
- The public About page should feel polished and calm, consistent with the newer public-safe placeholder treatment used elsewhere.
- Keep the About content readable and elegant.
- Do not expose internal provenance labels or source metadata in the public UI.
- If the block is placeholder-backed, render it in a tasteful public-safe way without showing TODO/provenance mechanics.
- Remove the temporary CSS workaround from `globals.css` if it is no longer needed.

**Acceptance criteria**

- About page no longer relies on the global CSS hack to hide internal labels.
- No public-facing provenance or placeholder status labels remain in the About page UI.
- The About panel still looks intentional and visually consistent with the rest of the site.
- No content schema or architecture files are changed.

**Handoff back to Architect**

- Confirm that the CSS workaround was removed or explain why it could not be.
- Summarize the final About placeholder presentation in 2-4 lines.

## Thread J: Final Copy Integration

**Objective**

Replace public-facing placeholder copy with approved final copy wherever that copy is now available, while preserving the architecture, asset registry, route structure, and component ownership model.

**Allowed to modify**

- `src/content/home.ts`
- `src/content/about.ts`
- `src/content/gallery.ts`
- `src/content/private-events.ts`
- `src/content/contact.ts`
- route/page feature files only if a small text-layout adjustment is required to fit the final copy cleanly

**Must not touch**

- `src/types/content.ts`
- `src/content/assets.ts`
- `src/content/site.ts`
- `src/lib/asset-registry.ts`
- `src/components/layout/**`
- `src/components/gallery/**`
- `src/components/forms/**`
- `src/app/layout.tsx`
- `docs/**` except this prompt file if absolutely necessary

**Read first**

- `docs/architecture.md`
- `docs/asset-map.md`
- `src/content/home.ts`
- `src/content/about.ts`
- `src/content/gallery.ts`
- `src/content/private-events.ts`
- `src/content/contact.ts`
- the current page feature files that render those content blocks

**Inputs**

- Use only approved copy provided in this thread or already present in the workspace.
- Do not invent polished final biography or marketing text if approved copy is missing.
- If some sections still do not have approved copy, leave them as safe public placeholders.

**Implementation direction**

- Preserve headings, CTA labels, hierarchy, and asset mapping.
- Replace placeholder text with final copy block-by-block, not with schema changes.
- Keep `CopyBlock` structure intact.
- Where copy becomes final, mark it canonical and keep the component rendering calm and public-safe.
- If the new copy length requires small spacing or line-length adjustments in a page feature, keep those adjustments minimal and local.
- Do not introduce duplicated sources of truth for copy.

**Acceptance criteria**

- Final approved copy is integrated into the correct `src/content/**` files.
- Any remaining missing sections stay honest and placeholder-backed.
- No architecture or schema changes are introduced.
- Page composition still matches the existing route structure and visual tone.

**Handoff back to Architect**

- List which content sections were upgraded from placeholder to canonical.
- List which sections are still awaiting approved copy.
- Mention any pages that needed minor layout adjustments because of copy length.

## Thread K: Contact Backend Wiring

**Objective**

Turn the Contact form from a client-side checklist into a real working submission flow using the existing Next.js app architecture, while preserving the current public design and validation model.

**Allowed to modify**

- `src/components/forms/**`
- `src/features/contact/contact-page.tsx` only if a small UI adjustment is needed
- `src/lib/validation/contact.ts`
- `src/app/api/**`
- `src/lib/contact/**`
- `README.md`
- `.env.example` if needed

**Must not touch**

- `src/types/content.ts` unless a minimal backend-facing type addition is truly required
- `src/content/**`
- `src/lib/asset-registry.ts`
- `src/components/layout/**`
- `src/components/gallery/**`
- `src/features/home/**`
- `src/features/about/**`
- `src/features/gallery/**`
- `src/features/private-events/**`
- `src/app/layout.tsx`
- `docs/**` except this prompt file if absolutely necessary

**Read first**

- `docs/architecture.md`
- `src/components/forms/contact-form.tsx`
- `src/features/contact/contact-page.tsx`
- `src/lib/validation/contact.ts`
- `README.md`

**Assumption to use unless blocked**

- There is no existing project backend and no approved third-party form provider already present.
- Implement a Next.js Route Handler at `/api/contact`.
- Keep provider integration modular:
  - preferred shape is a small contact service layer in `src/lib/contact/`
  - start with a server-side implementation that validates and prepares structured submission payloads
  - if no real mail/storage provider is configured, fail honestly with a clear user-facing message rather than pretending success

**Implementation direction**

- Reuse the existing field set and validation rules.
- Add server-side validation so the API does not trust the browser.
- Submit the form asynchronously from the existing UI.
- Return clear success/error responses.
- Do not claim success unless the server has actually accepted and processed the submission.
- Keep the provider boundary clean so a later thread can plug in email or CRM delivery without rewriting the UI.
- If environment variables are needed, document them in `README.md` and `.env.example`.
- Prefer no heavy dependencies unless truly necessary.

**Acceptance criteria**

- Contact form sends a real POST request to a local app endpoint.
- Client-side validation remains in place.
- Server-side validation exists too.
- UI reflects loading, success, and failure honestly.
- No fake success state remains.
- Architecture stays modular and backend wiring is isolated to contact-specific files.

**Handoff back to Architect**

- Explain the request/response shape briefly.
- State what happens when no provider is configured.
- List any env vars required.
- Mention what still remains for production readiness.
