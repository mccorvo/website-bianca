Rebuild a responsive portfolio website inspired by the structure below.

Project name: Bianca von Oppell
Pages:
- /
- /about
- /gallery
- /private-events
- /contact

Shared UI:
- Minimal header with text logo/name
- Primary nav: Home, About, Gallery, Private Events, Contact
- Footer with name, credentials line “LRSM BA (Hons) IGP”, and repeated nav

Content model:
- Home: hero image, short about excerpt, CTA to About, gallery preview
- About: long biography section, secondary “Previous Expertise” section, portrait
- Gallery: masonry/grid gallery with captions/credits
- Private Events: service pitch, CTA button to Contact
- Contact: portrait + form with fields name, email, phone, message

Implementation notes:
- Use local assets from ./home, ./about, ./contact, ./private-events, ./gallery
- Keep the design elegant, airy, and performance-focused
- Avoid Squarespace dependencies
- Build semantic HTML and responsive CSS
- Make the gallery images easy to replace through a data file
- Add accessible alt text placeholders based on filenames/manifest labels

Data source:
Read ./reports/asset_manifest.json for asset labels, credits, sizes, and original source URLs.
