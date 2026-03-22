export type RouteHref = "/" | "/about" | "/repertoire" | "/gallery" | "/private-events" | "/contact";

export type CopyStatus = "canonical" | "placeholder";
export type AltStatus = "derived" | "custom";
export type CreditStatus = "provided" | "missing";
export type CopySourceStatus = "confirmed" | "derived" | "missing";
export type SourceDocumentPath =
  | "docs/asset-map.md"
  | "reference/bvo_assets/reports/asset_manifest.json"
  | "reference/bvo_assets/reports/site_outline.md";
export type AssetId =
  | "about_main_portrait"
  | "contact_portrait"
  | "gallery_01"
  | "gallery_02"
  | "gallery_03"
  | "gallery_04"
  | "gallery_05"
  | "gallery_06"
  | "gallery_07"
  | "gallery_08"
  | "gallery_09"
  | "gallery_10"
  | "home_about_portrait"
  | "home_hero"
  | "private_events_image";

export interface NavItem {
  label: string;
  href: RouteHref;
}

export interface CopySourceMeta {
  label: string;
  status: CopySourceStatus;
  documents: SourceDocumentPath[];
}

export interface CopyBlock {
  text: string;
  status: CopyStatus;
  source: string;
  sourceMeta: CopySourceMeta;
}

export interface SiteConfig {
  siteName: string;
  siteUrl: string;
  titleTemplate: string;
  description: string;
  navigation: NavItem[];
  footerNavigation: NavItem[];
  credentialsLine: string;
  externalLinks: Array<{
    label: string;
    url: string;
  }>;
}

export interface AssetRecord {
  assetId: AssetId;
  pageSlug: RouteHref;
  pageUrl: string;
  role: string;
  label: string;
  credit: string | null;
  creditStatus: CreditStatus;
  sourceUrl: string;
  localPath: string;
  runtimePath: string;
  notes: string;
  format: string;
  width: number;
  height: number;
  bytes: number;
  sha256: string;
  altText: string;
  altStatus: AltStatus;
  metadataSource: SourceDocumentPath;
}

export interface PageManifestEntry {
  slug: RouteHref;
  url: string;
  title: string;
  headings: string[];
  cta: string[];
  assets: AssetId[];
  summary: string;
}

export interface HomePageContent {
  route: "/";
  title: string;
  heroAssetId: AssetId;
  aboutPortraitAssetId: AssetId;
  aboutHeading: string;
  aboutExcerpt: CopyBlock;
  aboutCtaLabel: string;
  aboutCtaHref: RouteHref;
  galleryHeading: string;
  galleryPreviewCount: number;
}

export interface AboutPageContent {
  route: "/about";
  title: string;
  introHeading: string;
  biography: CopyBlock;
  previousExpertiseHeading: string;
  previousExpertise: CopyBlock;
  portraitAssetId: AssetId;
}

export interface RepertoireCategory {
  title: string;
  description: string;
  items: string[];
}

export interface RepertoirePageContent {
  route: "/repertoire";
  title: string;
  eyebrow: string;
  intro: CopyBlock;
  purposeHeading: string;
  purposeText: string;
  categories: RepertoireCategory[];
  planningNotesHeading: string;
  planningNotes: string[];
  ctaLabel: string;
  ctaHref: RouteHref;
}

export interface GalleryPageContent {
  route: "/gallery";
  title: string;
  intro: CopyBlock;
  assetIds: AssetId[];
}

export interface PrivateEventsPageContent {
  route: "/private-events";
  title: string;
  heading: string;
  servicePitch: CopyBlock;
  ctaLabel: string;
  ctaHref: RouteHref;
  imageAssetId: AssetId;
}

export interface ContactFormValues {
  name: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  message: string;
}

export type ContactFieldLabel =
  | "Name (required)"
  | "First Name"
  | "Last Name"
  | "Email (required)"
  | "Phone"
  | "Message (required)";

export type ContactFieldName = keyof ContactFormValues;

export interface ContactFieldDefinition {
  name: ContactFieldName;
  label: string;
  manifestLabel: ContactFieldLabel;
  required: boolean;
  inputType: "text" | "email" | "tel" | "textarea";
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export interface ContactPageContent {
  route: "/contact";
  title: string;
  heading: string;
  intro: CopyBlock;
  portraitAssetId: AssetId;
  submitLabel: string;
}
