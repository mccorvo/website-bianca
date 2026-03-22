import type { Metadata } from "next";

import { getPageManifestEntry } from "@/content/assets";
import { privateEventsPageContent } from "@/content/private-events";
import { PrivateEventsPage } from "@/features/private-events/private-events-page";

const privateEventsManifest = getPageManifestEntry("/private-events");

export const metadata: Metadata = {
  title: privateEventsPageContent.title,
  description: privateEventsManifest.summary,
  alternates: {
    canonical: privateEventsManifest.slug
  }
};

export default function Page() {
  return <PrivateEventsPage />;
}
