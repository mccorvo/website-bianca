import { getPageManifestEntry } from "@/content/assets";
import { createPlaceholderCopy, sourceDocuments } from "@/content/metadata";
import type { PrivateEventsPageContent } from "@/types/content";

const privateEventsManifest = getPageManifestEntry("/private-events");

export const privateEventsPageContent: PrivateEventsPageContent = {
  route: "/private-events",
  title: privateEventsManifest.title,
  heading: privateEventsManifest.headings[0] ?? "Looking for a singer?",
  servicePitch: createPlaceholderCopy(
    "[TODO: Replace with approved service copy covering weddings, baptisms, funerals, corporate functions, and other events.]",
    "Missing prose; service categories and CTA are preserved from the manifest.",
    [sourceDocuments.siteOutline, sourceDocuments.assetManifest, sourceDocuments.assetMap]
  ),
  ctaLabel: privateEventsManifest.cta[0] ?? "Enquire Now",
  ctaHref: "/contact",
  imageAssetId: "private_events_image"
};
