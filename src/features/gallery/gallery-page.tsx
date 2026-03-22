import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { galleryPageContent } from "@/content/gallery";
import { Container } from "@/components/primitives/container";
import { CopyBlockNote } from "@/components/primitives/copy-block-note";
import { getAssets } from "@/lib/asset-registry";

export function GalleryPage() {
  const galleryAssets = getAssets(galleryPageContent.assetIds);

  return (
    <section className="py-16">
      <Container>
        <div className="space-y-12">
          <header className="space-y-4">
            <p className="text-sm uppercase tracking-[0.28em] text-bronze">Gallery</p>
            <h1 className="font-display text-5xl text-ink">{galleryPageContent.title}</h1>
            <div className="max-w-3xl">
              <CopyBlockNote
                block={galleryPageContent.intro}
                placeholderText="Open any image below for a closer look through the gallery."
              />
            </div>
            <p className="text-sm uppercase tracking-[0.24em] text-stone-500">Tap or click an image to expand it.</p>
          </header>

          <GalleryGrid
            assets={galleryAssets}
            listLabel={`${galleryPageContent.title} image list`}
            priorityCount={3}
            sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
          />
        </div>
      </Container>
    </section>
  );
}
