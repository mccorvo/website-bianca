import type { Metadata } from "next";

import { getPageManifestEntry } from "@/content/assets";
import { HomePage } from "@/features/home/home-page";

const homeManifest = getPageManifestEntry("/");

export const metadata: Metadata = {
  description: homeManifest.summary,
  alternates: {
    canonical: homeManifest.slug
  }
};

export default function Page() {
  return <HomePage />;
}
