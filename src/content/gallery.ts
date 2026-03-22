import { getPageManifestEntry } from "@/content/assets";
import { createPlaceholderCopy, sourceDocuments } from "@/content/metadata";
import type { GalleryPageContent } from "@/types/content";

const galleryManifest = getPageManifestEntry("/gallery");

export const galleryPageContent: GalleryPageContent = {
  route: "/gallery",
  title: galleryManifest.title,
  intro: createPlaceholderCopy(
    "[TODO: Add any approved gallery intro copy if source material becomes available. Captions and credits should continue to come from the manifest.]",
    "Missing prose; the local source package preserves image metadata but not gallery intro copy.",
    [sourceDocuments.siteOutline, sourceDocuments.assetManifest, sourceDocuments.assetMap]
  ),
  assetIds: galleryManifest.assets
};
