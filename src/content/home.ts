import { getPageManifestEntry } from "@/content/assets";
import { createCopyBlock, sourceDocuments } from "@/content/metadata";
import type { HomePageContent } from "@/types/content";

const homeManifest = getPageManifestEntry("/");

export const homePageContent: HomePageContent = {
  route: "/",
  title: homeManifest.title,
  heroAssetId: "home_hero",
  aboutPortraitAssetId: "home_about_portrait",
  aboutHeading: homeManifest.headings[0] ?? "About Me",
  aboutExcerpt: createCopyBlock({
    text: "Bianca von Oppell is a classically trained singer, focused on opera stages and solo concerts. She specialises in the interpretation of baroque and classical works, which showcase her vocal abilities and knowledge of historical performance practice. Her goal is to bridge the rich musical past with contemporary audiences, preserving and conveying the timeless beauty and relevance of this music.",
    status: "canonical",
    sourceLabel: "Approved homepage About Me excerpt provided by the project owner.",
    sourceStatus: "confirmed",
    documents: []
  }),
  aboutCtaLabel: homeManifest.cta[0] ?? "Learn more",
  aboutCtaHref: "/about",
  galleryHeading: homeManifest.headings[1] ?? "Gallery",
  galleryPreviewCount: 4
};
