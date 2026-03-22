import Image from "next/image";
import Link from "next/link";

import { privateEventsPageContent } from "@/content/private-events";
import { Container } from "@/components/primitives/container";
import { CopyBlockNote } from "@/components/primitives/copy-block-note";
import { getAsset } from "@/lib/asset-registry";

export function PrivateEventsPage() {
  const pageImage = getAsset(privateEventsPageContent.imageAssetId);

  return (
    <section className="py-16">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <div className="space-y-8">
            <header className="space-y-4">
              <p className="text-sm uppercase tracking-[0.28em] text-bronze">Private Events</p>
              <h1 className="font-display text-5xl text-ink">{privateEventsPageContent.heading}</h1>
            </header>

            <div className="max-w-prose">
              <CopyBlockNote block={privateEventsPageContent.servicePitch} />
            </div>

            <div className="rounded-[2rem] border border-stone-200/80 bg-white/90 p-6 shadow-card">
              <p className="max-w-xl text-base leading-7 text-stone-700">
                Use the contact page to start a booking conversation about repertoire, availability, and event details.
              </p>
              <Link
                href={privateEventsPageContent.ctaHref}
                className="mt-5 inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm uppercase tracking-[0.18em] text-white transition hover:bg-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
              >
                {privateEventsPageContent.ctaLabel}
              </Link>
            </div>
          </div>

          <figure className="overflow-hidden rounded-[2rem] bg-white shadow-card">
            <Image
              src={pageImage.runtimePath}
              alt={pageImage.altText}
              width={pageImage.width}
              height={pageImage.height}
              priority
              sizes="(min-width: 1024px) 48vw, 100vw"
              className="h-full w-full object-cover"
            />
          </figure>
        </div>
      </Container>
    </section>
  );
}
