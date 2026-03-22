# Website_Bianca

Phase 1 rebuild scaffold for the public `bvonoppell.com` structure using a local-asset-first Next.js codebase.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- ESLint

## Reference Sources

- Immutable import bundle: `reference/bvo_assets/`
- Canonical asset manifest: `reference/bvo_assets/reports/asset_manifest.json`
- Runtime assets: `public/assets/bianca/`
- Architecture docs: `docs/`

## Scripts

- `python3 scripts/sync-reference-assets.py`
- `npm run sync:assets`
- `npm run dev`
- `npm run lint`
- `npm run check`
- `npm run typecheck`
- `npm run build`

## Shell Conventions

- `src/app/layout.tsx` owns the public shell: skip link, header, main landmark, and footer.
- Public navigation is intentionally limited to `/`, `/about`, `/gallery`, `/private-events`, and `/contact`.
- Route files under `src/app/**/page.tsx` should stay thin and only export route metadata plus the page feature entrypoint.
- Page features should render content sections inside `main` and should not recreate global navigation or footer chrome.
- Shared spacing, colors, and focus treatment live in `src/app/globals.css`, `tailwind.config.ts`, and `src/components/primitives/container.tsx`.
- Metadata follows the site-level defaults in `src/app/layout.tsx`; route files should usually set `title` only unless a page needs a specific override.

## Notes

- The source package contains route structure, headings, CTA labels, contact field requirements, and local media assets.
- Missing long-form prose is intentionally represented as structured placeholders until approved copy is supplied.
- Verification depends on the local machine having `node` and `npm` available.

## Contact Form Delivery

The contact form now posts JSON to `POST /api/contact` using the existing six-field shape:

```json
{
  "name": "Jane Doe",
  "firstName": "Jane",
  "lastName": "Doe",
  "email": "jane@example.com",
  "phone": "+43 555 123456",
  "message": "We would love to book Bianca for our ceremony."
}
```

The route revalidates the payload server-side with `src/lib/validation/contact.ts` and returns JSON responses in one of these shapes:

```json
{ "ok": true, "message": "Your enquiry has been sent successfully. Bianca will be in touch as soon as possible." }
```

```json
{
  "ok": false,
  "code": "VALIDATION_ERROR",
  "message": "Please correct the highlighted fields and try again.",
  "errors": {
    "email": "Enter a valid email address."
  }
}
```

Delivery is isolated under `src/lib/contact/`. The server prepares a structured submission payload and forwards it to a configured webhook endpoint. If no delivery provider is configured, `/api/contact` returns `503` with `code: "NOT_CONFIGURED"` and the UI shows that failure state instead of a fake success message.

Structured delivery payload:

```json
{
  "submittedAt": "2026-03-22T10:00:00.000Z",
  "enquiry": {
    "name": "Jane Doe",
    "firstName": "Jane",
    "lastName": "Doe",
    "email": "jane@example.com",
    "phone": "+43 555 123456",
    "message": "We would love to book Bianca for our ceremony."
  },
  "source": {
    "site": "Website_Bianca",
    "pathname": "/contact",
    "origin": "https://example.com",
    "userAgent": "Mozilla/5.0 ...",
    "forwardedFor": "203.0.113.5"
  }
}
```

Optional environment variables:

- `CONTACT_WEBHOOK_URL`: Absolute `http` or `https` endpoint that accepts the structured JSON payload.
- `CONTACT_WEBHOOK_SECRET`: Optional shared secret sent as the `X-Contact-Webhook-Secret` header.

Production follow-up still needed:

- Connect the webhook to a real email, CRM, or storage workflow.
- Add spam protection and rate limiting.
- Add structured logging, alerting, and delivery monitoring.
- Add integration tests for the API route and downstream delivery behavior.
