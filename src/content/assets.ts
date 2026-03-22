import rawManifest from "../../reference/bvo_assets/reports/asset_manifest.json";

import { sourceDocuments } from "@/content/metadata";
import type { AssetId, AssetRecord, ContactFieldLabel, PageManifestEntry, RouteHref } from "@/types/content";

type RawManifestAsset = {
  asset_id: AssetId;
  page_slug: RouteHref;
  page_url: string;
  role: string;
  label: string;
  credit: string | null;
  source_url: string;
  local_path: string;
  notes: string;
  format: string;
  width: number;
  height: number;
  bytes: number;
  sha256: string;
};

type RawManifestPage = {
  slug: RouteHref;
  url: string;
  title: string;
  headings: string[];
  cta: string[];
  assets: AssetId[];
  summary: string;
};

type ManifestFile = {
  site_name: string;
  site_url: string;
  navigation: string[];
  footer_navigation: string[];
  external_links: Array<{ label: string; url: string }>;
  contact_form_fields: ContactFieldLabel[];
  observations: string[];
  limitations: string[];
  pages: RawManifestPage[];
  assets: RawManifestAsset[];
};

export const siteManifest = rawManifest as ManifestFile;
export const runtimeAssetBasePath = "/assets/bianca" as const;

export const pageManifest = siteManifest.pages.map<PageManifestEntry>((page) => ({
  slug: page.slug,
  url: page.url,
  title: page.title,
  headings: page.headings,
  cta: page.cta,
  assets: page.assets,
  summary: page.summary
}));

export const assetCatalog = siteManifest.assets.map<AssetRecord>((asset) => ({
  assetId: asset.asset_id,
  pageSlug: asset.page_slug,
  pageUrl: asset.page_url,
  role: asset.role,
  label: asset.label,
  credit: asset.credit,
  creditStatus: asset.credit ? "provided" : "missing",
  sourceUrl: asset.source_url,
  localPath: asset.local_path,
  runtimePath: `${runtimeAssetBasePath}/${asset.local_path}`,
  notes: asset.notes,
  format: asset.format,
  width: asset.width,
  height: asset.height,
  bytes: asset.bytes,
  sha256: asset.sha256,
  altText: asset.label,
  altStatus: "derived",
  metadataSource: sourceDocuments.assetManifest
}));

export const pageManifestBySlug = new Map(pageManifest.map((page) => [page.slug, page] as const));
export const assetCatalogById = new Map(assetCatalog.map((asset) => [asset.assetId, asset] as const));
export const siteObservations = siteManifest.observations;
export const siteLimitations = siteManifest.limitations;
export const contactFieldManifest = siteManifest.contact_form_fields;

export function getPageManifestEntry(pageSlug: RouteHref): PageManifestEntry {
  const page = pageManifestBySlug.get(pageSlug);

  if (!page) {
    throw new Error(`Missing page manifest entry for slug: ${pageSlug}`);
  }

  return page;
}

export function getAssetManifestRecord(assetId: AssetId): AssetRecord {
  const asset = assetCatalogById.get(assetId);

  if (!asset) {
    throw new Error(`Missing asset manifest record for id: ${assetId}`);
  }

  return asset;
}
