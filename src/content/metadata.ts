import type { CopyBlock, CopySourceMeta, CopyStatus, SourceDocumentPath } from "@/types/content";

export const sourceDocuments = {
  assetMap: "docs/asset-map.md",
  assetManifest: "reference/bvo_assets/reports/asset_manifest.json",
  siteOutline: "reference/bvo_assets/reports/site_outline.md"
} as const satisfies Record<string, SourceDocumentPath>;

type BuildCopyBlockOptions = {
  text: string;
  status: CopyStatus;
  sourceLabel: string;
  sourceStatus: CopySourceMeta["status"];
  documents: SourceDocumentPath[];
};

export function createCopyBlock({
  text,
  status,
  sourceLabel,
  sourceStatus,
  documents
}: BuildCopyBlockOptions): CopyBlock {
  return {
    text,
    status,
    source: sourceLabel,
    sourceMeta: {
      label: sourceLabel,
      status: sourceStatus,
      documents
    }
  };
}

export function createPlaceholderCopy(text: string, sourceLabel: string, documents: SourceDocumentPath[]): CopyBlock {
  return createCopyBlock({
    text,
    status: "placeholder",
    sourceLabel,
    sourceStatus: "missing",
    documents
  });
}
