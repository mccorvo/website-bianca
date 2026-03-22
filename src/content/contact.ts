import { getPageManifestEntry } from "@/content/assets";
import { createPlaceholderCopy, sourceDocuments } from "@/content/metadata";
import type { ContactPageContent } from "@/types/content";

const contactManifest = getPageManifestEntry("/contact");

export const contactPageContent: ContactPageContent = {
  route: "/contact",
  title: contactManifest.title,
  heading: contactManifest.headings[0] ?? "Contact",
  intro: createPlaceholderCopy(
    "[TODO: Replace with approved contact introduction copy or booking instructions if source material is provided.]",
    "Missing prose; the local source package confirms the heading and form structure only.",
    [sourceDocuments.siteOutline, sourceDocuments.assetManifest, sourceDocuments.assetMap]
  ),
  portraitAssetId: "contact_portrait",
  submitLabel: contactManifest.cta[0] ?? "SEND"
};
