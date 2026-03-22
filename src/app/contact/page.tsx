import type { Metadata } from "next";

import { getPageManifestEntry } from "@/content/assets";
import { contactPageContent } from "@/content/contact";
import { ContactPage } from "@/features/contact/contact-page";

const contactManifest = getPageManifestEntry("/contact");

export const metadata: Metadata = {
  title: contactPageContent.title,
  description: contactManifest.summary,
  alternates: {
    canonical: contactManifest.slug
  }
};

export default function Page() {
  return <ContactPage />;
}
