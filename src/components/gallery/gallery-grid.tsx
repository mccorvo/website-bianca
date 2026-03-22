"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type MouseEvent } from "react";

import { GalleryCard, type GalleryCardTitleTag } from "@/components/gallery/gallery-card";
import type { AssetRecord } from "@/types/content";

type GalleryGridProps = {
  assets: readonly AssetRecord[];
  className?: string;
  listLabel?: string;
  itemClassName?: string;
  cardClassName?: string;
  imageClassName?: string;
  captionClassName?: string;
  titleClassName?: string;
  creditClassName?: string;
  titleAs?: GalleryCardTitleTag;
  sizes?: string;
  priorityCount?: number;
};

function getWrappedIndex(index: number, direction: -1 | 1, length: number) {
  return (index + direction + length) % length;
}

export function GalleryGrid({
  assets,
  className,
  listLabel = "Gallery images",
  itemClassName,
  cardClassName,
  imageClassName,
  captionClassName,
  titleClassName,
  creditClassName,
  titleAs = "p",
  sizes,
  priorityCount = 0
}: GalleryGridProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const returnFocusIndexRef = useRef<number | null>(null);
  const titleId = useId();
  const descriptionId = useId();
  const gridClassName = [
    "m-0 grid list-none gap-5 p-0 sm:grid-cols-2 xl:grid-cols-3",
    className
  ]
    .filter(Boolean)
    .join(" ");
  const listItemClassName = ["list-none", itemClassName].filter(Boolean).join(" ");
  const selectedAsset = selectedIndex === null ? null : assets[selectedIndex];

  function openLightbox(index: number) {
    returnFocusIndexRef.current = index;
    setSelectedIndex(index);
  }

  function closeLightbox() {
    setSelectedIndex(null);
  }

  function moveSelection(direction: -1 | 1) {
    setSelectedIndex((current) => {
      if (current === null || assets.length === 0) {
        return current;
      }

      return getWrappedIndex(current, direction, assets.length);
    });
  }

  function handleDialogClick(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === event.currentTarget) {
      closeLightbox();
    }
  }

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    if (selectedIndex !== null) {
      if (!dialog.open) {
        dialog.showModal();
        closeButtonRef.current?.focus();
      }

      return;
    }

    if (dialog.open) {
      dialog.close();
    }
  }, [selectedIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog) {
      return;
    }

    function handleClose() {
      setSelectedIndex(null);
    }

    dialog.addEventListener("close", handleClose);

    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, []);

  useEffect(() => {
    if (selectedIndex !== null) {
      return;
    }

    const returnFocusIndex = returnFocusIndexRef.current;

    if (returnFocusIndex === null) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      triggerRefs.current[returnFocusIndex]?.focus();
    }, 0);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex === null || assets.length < 2) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setSelectedIndex((current) => {
          if (current === null) {
            return current;
          }

          return getWrappedIndex(current, 1, assets.length);
        });
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSelectedIndex((current) => {
          if (current === null) {
            return current;
          }

          return getWrappedIndex(current, -1, assets.length);
        });
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [assets.length, selectedIndex]);

  return (
    <>
      <ol aria-label={listLabel} className={gridClassName}>
        {assets.map((asset, index) => (
          <li key={asset.assetId} className={listItemClassName}>
            <button
              type="button"
              ref={(element) => {
                triggerRefs.current[index] = element;
              }}
              className="group relative block w-full rounded-[1.85rem] text-left"
              aria-haspopup="dialog"
              aria-label={`Open image ${index + 1} of ${assets.length}: ${asset.label}`}
              onClick={() => openLightbox(index)}
            >
              <GalleryCard
                asset={asset}
                className={[
                  "border border-white/60 bg-white/95 group-hover:-translate-y-1 group-hover:shadow-[0_24px_60px_rgba(33,28,25,0.14)]",
                  cardClassName
                ]
                  .filter(Boolean)
                  .join(" ")}
                imageClassName={["group-hover:scale-[1.03]", imageClassName].filter(Boolean).join(" ")}
                captionClassName={captionClassName}
                titleClassName={titleClassName}
                creditClassName={creditClassName}
                titleAs={titleAs}
                sizes={sizes}
                priority={index < priorityCount}
              />
              <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-white/92 px-3 py-1 text-[0.65rem] uppercase tracking-[0.22em] text-ink shadow-sm">
                View larger
              </span>
            </button>
          </li>
        ))}
      </ol>

      <dialog
        ref={dialogRef}
        className="gallery-lightbox m-auto w-[min(92vw,72rem)] max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#18120f]/95 p-0 text-parchment shadow-[0_32px_120px_rgba(0,0,0,0.45)]"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onClick={handleDialogClick}
      >
        {selectedAsset ? (
          <div className="flex max-h-[calc(100vh-2rem)] flex-col">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-6">
              <div className="space-y-1">
                <p className="text-[0.68rem] uppercase tracking-[0.28em] text-white/65">
                  Image {selectedIndex! + 1} of {assets.length}
                </p>
                <h2 id={titleId} className="font-display text-2xl text-white sm:text-3xl">
                  {selectedAsset.label}
                </h2>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                className="rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.22em] text-white transition hover:border-white/35 hover:bg-white/10"
                onClick={closeLightbox}
              >
                Close
              </button>
            </div>

            <div className="grid gap-5 overflow-y-auto p-4 sm:grid-cols-[minmax(0,1fr)_15rem] sm:p-6">
              <div className="overflow-hidden rounded-[1.6rem] bg-white/5">
                <Image
                  src={selectedAsset.runtimePath}
                  alt={selectedAsset.altText}
                  width={selectedAsset.width}
                  height={selectedAsset.height}
                  sizes="(min-width: 640px) 68vw, 92vw"
                  className="h-auto max-h-[70vh] w-full object-contain"
                />
              </div>

              <div className="flex flex-col justify-between gap-5">
                <div id={descriptionId} className="space-y-4 text-sm leading-6 text-white/80">
                  <p>Use the arrow keys or the buttons below to move through the gallery.</p>
                  {selectedAsset.credit ? (
                    <p>
                      <span className="block text-[0.68rem] uppercase tracking-[0.28em] text-white/55">Credit</span>
                      <span className="mt-2 block">{selectedAsset.credit}</span>
                    </p>
                  ) : null}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    className="rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.22em] text-white transition hover:border-white/35 hover:bg-white/10"
                    onClick={() => moveSelection(-1)}
                  >
                    Previous
                  </button>
                  <button
                    type="button"
                    className="rounded-full border border-white/15 px-4 py-2 text-xs uppercase tracking-[0.22em] text-white transition hover:border-white/35 hover:bg-white/10"
                    onClick={() => moveSelection(1)}
                  >
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
