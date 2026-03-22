# Bianca von Oppell – site outline for rebuild

## What is in this package
- 15 public image assets downloaded from the live site.
- Structured manifest in JSON and CSV.
- A local HTML index for browsing the assets.
- A contact sheet PNG.
- A Python crawler you can run locally to pull remaining public assets such as HTML/CSS/JS/media references.

## Site map
- / → Home
- /about → About
- /gallery → Gallery
- /private-events → Private Events
- /contact → Contact
- /studio → linked in footer, but currently 404
- /cart → exists, appears platform-generated / empty

## Page-level structure
### Home
- Hero image
- Short intro section labelled “About Me”
- CTA: “Learn more”
- Gallery preview
- Footer with credential line: LRSM BA (Hons) IGP

### About
- Main heading: “About Me”
- Long bio / repertoire / studies / work history
- Subheading: “PREVIOUS EXPERTISE”
- One portrait image

### Gallery
- 10 gallery images
- Labels/credits included in the manifest

### Private Events
- Heading: “Looking for a singer?”
- Event-services sales copy
- CTA: “Enquire Now”
- One image

### Contact
- Heading: “Contact”
- Contact form fields:
  - Name (required)
  - First Name
  - Last Name
  - Email (required)
  - Phone
  - Message (required)
- One portrait image

## Visual notes
- Clean portfolio / performer layout
- Heavy use of portrait photography and performance stills
- Minimal navigation
- Footer repeated across pages

## Recommended rebuild order in Codex
1. Recreate the shell layout (header, nav, footer).
2. Build each page route.
3. Drop in the page assets from this folder.
4. Use the crawler to fetch CSS/JS/remaining public resources locally if you want a closer mirror.
5. Replace Squarespace-specific form/cart behavior with your own stack.
