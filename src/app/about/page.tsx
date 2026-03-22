import type { Metadata } from "next";

import { getPageManifestEntry } from "@/content/assets";
import { aboutPageContent } from "@/content/about";
import { AboutPage } from "@/features/about/about-page";

const aboutManifest = getPageManifestEntry("/about");

export const metadata: Metadata = {
  title: aboutPageContent.title,
  description: aboutManifest.summary,
  alternates: {
    canonical: aboutManifest.slug
  }
};

export default function Page() {
  return <AboutPage />;
}
