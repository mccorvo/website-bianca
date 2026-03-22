import Image from "next/image";

import type { AssetRecord } from "@/types/content";

export type GalleryCardTitleTag = "p" | "h2" | "h3";

type GalleryCardProps = {
  asset: AssetRecord;
  className?: string;
  imageClassName?: string;
  captionClassName?: string;
  titleClassName?: string;
  creditClassName?: string;
  titleAs?: GalleryCardTitleTag;
  sizes?: string;
  priority?: boolean;
};

export function GalleryCard({
  asset,
  className,
  imageClassName,
  captionClassName,
  titleClassName,
  creditClassName,
  titleAs = "p",
  sizes = "(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw",
  priority = false
}: GalleryCardProps) {
  const Title = titleAs;
  const figureClassName = [
    "overflow-hidden rounded-[1.75rem] bg-white shadow-card transition duration-300",
    className
  ]
    .filter(Boolean)
    .join(" ");
  const imageClasses = ["h-auto w-full object-cover transition duration-500", imageClassName].filter(Boolean).join(" ");
  const captionClasses = ["space-y-1 p-4 sm:p-5", captionClassName].filter(Boolean).join(" ");
  const titleClasses = ["text-lg leading-snug text-ink", titleClassName].filter(Boolean).join(" ");
  const creditClasses = ["text-sm text-stone-600", creditClassName].filter(Boolean).join(" ");

  return (
    <figure className={figureClassName}>
      <Image
        src={asset.runtimePath}
        alt={asset.altText}
        width={asset.width}
        height={asset.height}
        sizes={sizes}
        priority={priority}
        className={imageClasses}
      />
      <figcaption className={captionClasses}>
        <Title className={titleClasses}>{asset.label}</Title>
        {asset.credit ? (
          <p className={creditClasses}>
            <span className="sr-only">Credit: </span>
            {asset.credit}
          </p>
        ) : null}
      </figcaption>
    </figure>
  );
}
