import { getPageManifestEntry } from "@/content/assets";
import { sourceDocuments } from "@/content/metadata";
import type { PrivateEventsPageContent } from "@/types/content";

const privateEventsManifest = getPageManifestEntry("/private-events");

export const privateEventsPageContent: PrivateEventsPageContent = {
  route: "/private-events",
  title: privateEventsManifest.title,
  heading: privateEventsManifest.headings[0] ?? "Looking for a singer?",
  servicePitch: {
    text: `Alongside her professional engagements, Bianca regularly sings at events, including weddings, baptisms, funerals and corporate functions.

If you are looking for a classical singer who brings elegance and emotional depth to any occasion, Bianca is the perfect choice. With a versatile repertoire spanning from sacred and classical works to contemporary pieces, she can tailor her performance to suit the atmosphere and tone of your event. Whether it's the grandeur of a wedding ceremony, the solemnity of a funeral, or a special exhibition opening, Bianca’s voice will add a unique and unforgettable touch.

You can contact Bianca today to discuss how her music can enhance your upcoming event. Additionally, feel free to request a demo to hear her voice and the range of her repertoire!`,
    status: "canonical",
    source: "User-provided approved Private Events copy.",
    sourceMeta: {
      label: "Approved private events copy",
      status: "confirmed",
      documents: [sourceDocuments.assetMap]
    }
  },
  ctaLabel: privateEventsManifest.cta[0] ?? "Enquire Now",
  ctaHref: "/contact",
  imageAssetId: "private_events_image"
};
