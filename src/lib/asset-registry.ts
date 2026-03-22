import { assetCatalog, assetCatalogById, getPageManifestEntry } from "@/content/assets";
import type { AssetId, AssetRecord, RouteHref } from "@/types/content";

const assetsByPage = new Map<RouteHref, AssetRecord[]>();

for (const asset of assetCatalog) {
  const pageAssets = assetsByPage.get(asset.pageSlug) ?? [];
  pageAssets.push(asset);
  assetsByPage.set(asset.pageSlug, pageAssets);
}

export const assetRegistry = {
  all: assetCatalog,
  byId: assetCatalogById,
  byPage: assetsByPage
} as const;

export function getAsset(assetId: AssetId): AssetRecord {
  const asset = assetRegistry.byId.get(assetId);

  if (!asset) {
    throw new Error(`Missing asset for id: ${assetId}`);
  }

  return asset;
}

export function getAssets(assetIds: readonly AssetId[]): AssetRecord[] {
  return assetIds.map((assetId) => getAsset(assetId));
}

export function getAssetsByPage(pageSlug: RouteHref): AssetRecord[] {
  return assetRegistry.byPage.get(pageSlug) ?? [];
}

export function getGalleryAssets(): AssetRecord[] {
  return getAssets(getPageManifestEntry("/gallery").assets);
}

export function getHomeGalleryPreview(limit = 4): AssetRecord[] {
  return getGalleryAssets().slice(0, limit);
}

export function getCreditLine(asset: AssetRecord): string | null {
  return asset.credit ? `Credit: ${asset.credit}` : null;
}
