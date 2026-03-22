import Image from "next/image";
import Link from "next/link";

import { homePageContent } from "@/content/home";
import { Container } from "@/components/primitives/container";
import { CopyBlockNote } from "@/components/primitives/copy-block-note";
import { siteConfig } from "@/content/site";
import { getAsset, getHomeGalleryPreview } from "@/lib/asset-registry";

export function HomePage() {
  const hero = getAsset(homePageContent.heroAssetId);
  const aboutPortrait = getAsset(homePageContent.aboutPortraitAssetId);
  const galleryPreview = getHomeGalleryPreview(homePageContent.galleryPreviewCount);
  const heroSupportLine = "A quieter introduction to the artist, recent imagery, and performance work.";

  return (
    <div className="space-y-16 pb-16 lg:space-y-20">
      <section className="relative left-1/2 right-1/2 w-screen -translate-x-1/2">
        <div className="relative isolate overflow-hidden bg-ink shadow-[0_28px_90px_rgba(33,28,25,0.16)]">
          <div className="absolute inset-0">
            <Image
              src={hero.runtimePath}
              alt={hero.altText}
              width={hero.width}
              height={hero.height}
              priority
              sizes="100vw"
              className="h-full w-full object-cover object-[72%_center] sm:object-[70%_center] lg:object-center"
            />
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(118deg,rgba(14,12,11,0.9)_0%,rgba(14,12,11,0.74)_28%,rgba(14,12,11,0.18)_62%,rgba(14,12,11,0.26)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,12,11,0.04)_0%,rgba(14,12,11,0)_28%,rgba(14,12,11,0.24)_62%,rgba(14,12,11,0.8)_100%)]" />
          <div className="absolute left-[-8%] top-[12%] h-56 w-56 rounded-full bg-white/14 blur-3xl sm:h-72 sm:w-72" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-[radial-gradient(circle_at_bottom,rgba(255,255,255,0.16),transparent_62%)]" />

          <div className="relative mx-auto flex min-h-[calc(100svh-4.75rem)] w-full max-w-[96rem] flex-col justify-between gap-10 px-6 py-8 text-white sm:px-8 sm:py-10 lg:min-h-[calc(100svh-5.5rem)] lg:px-12 lg:py-12 xl:px-16">
            <div className="flex justify-end">
              {hero.credit ? (
                <p className="text-[0.68rem] uppercase tracking-[0.24em] text-white/70 sm:text-[0.72rem]">
                  Photo by {hero.credit}
                </p>
              ) : null}
            </div>

            <div className="max-w-[38rem] pb-2 sm:pb-4 lg:pb-8">
              <p className="text-[0.72rem] uppercase tracking-[0.34em] text-white/72">{siteConfig.credentialsLine}</p>
              <h1 className="mt-5 max-w-[8.5ch] font-display text-5xl leading-[0.92] sm:text-6xl lg:text-[5.75rem] xl:text-[6.5rem]">
                Bianca <span className="whitespace-nowrap">von Oppell</span>
              </h1>
              <p className="mt-6 max-w-xl text-sm leading-6 text-white/80 sm:text-base sm:leading-7 lg:text-lg lg:leading-8">
                {heroSupportLine}
              </p>
              <div className="mt-8">
                <Link
                  href={homePageContent.aboutCtaHref}
                  className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-medium text-ink transition hover:bg-white/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  {homePageContent.aboutCtaLabel}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div className="space-y-6">
              <h2 className="font-display text-4xl text-ink sm:text-5xl">{homePageContent.aboutHeading}</h2>
              <div className="max-w-2xl">
                <CopyBlockNote block={homePageContent.aboutExcerpt} />
              </div>
              <Link
                href={homePageContent.aboutCtaHref}
                className="inline-flex items-center rounded-full border border-ink px-6 py-3 text-sm uppercase tracking-[0.18em] text-ink transition hover:border-bronze hover:text-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
              >
                {homePageContent.aboutCtaLabel}
              </Link>
            </div>
            <div className="relative overflow-hidden rounded-[2rem] bg-white shadow-card">
              <Image
                src={aboutPortrait.runtimePath}
                alt={aboutPortrait.altText}
                width={aboutPortrait.width}
                height={aboutPortrait.height}
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Container>
      </section>

      <section>
        <Container>
          <div className="mb-8 flex items-end justify-between gap-4">
            <h2 className="font-display text-4xl text-ink sm:text-5xl">{homePageContent.galleryHeading}</h2>
            <Link
              href="/gallery"
              className="text-sm uppercase tracking-[0.18em] text-ink underline decoration-bronze/50 underline-offset-4"
            >
              View gallery
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {galleryPreview.map((asset) => (
              <Link
                key={asset.assetId}
                href="/gallery"
                aria-label={`Open the Gallery page from ${asset.label}`}
                className="group block overflow-hidden rounded-[1.75rem] bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(33,28,25,0.14)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
              >
                <article>
                  <Image
                    src={asset.runtimePath}
                    alt={asset.altText}
                    width={asset.width}
                    height={asset.height}
                    sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw"
                    className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="space-y-2 p-4">
                    <h3 className="text-lg text-ink">{asset.label}</h3>
                    {asset.credit ? <p className="text-sm text-stone-600">{asset.credit}</p> : null}
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
