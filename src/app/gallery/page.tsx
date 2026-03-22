import type { Metadata } from "next";

import { getPageManifestEntry } from "@/content/assets";
import { GalleryPage } from "@/features/gallery/gallery-page";

const galleryManifest = getPageManifestEntry("/gallery");

export const metadata: Metadata = {
  title: galleryManifest.title,
  description: galleryManifest.summary,
  alternates: {
    canonical: galleryManifest.slug
  }
};

export default function Page() {
  return <GalleryPage />;
}
