import Image from "next/image";

import { aboutPageContent } from "@/content/about";
import { Container } from "@/components/primitives/container";
import { getAsset } from "@/lib/asset-registry";
import { AboutCopyPanel } from "@/features/about/about-copy-panel";

export function AboutPage() {
  const portrait = getAsset(aboutPageContent.portraitAssetId);

  return (
    <section className="py-16 lg:py-20">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
          <div className="space-y-10">
            <header className="space-y-4">
              <p className="text-sm uppercase tracking-[0.28em] text-bronze">About</p>
              <h1 className="font-display text-5xl text-ink sm:text-6xl">{aboutPageContent.introHeading}</h1>
            </header>

            <AboutCopyPanel block={aboutPageContent.biography} />

            <section className="space-y-4 border-t border-stone-200 pt-8">
              <h2 className="text-2xl uppercase tracking-[0.18em] text-ink">
                {aboutPageContent.previousExpertiseHeading}
              </h2>
              <AboutCopyPanel block={aboutPageContent.previousExpertise} />
            </section>
          </div>

          <div className="space-y-3 lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-[2rem] bg-white shadow-card">
              <Image
                src={portrait.runtimePath}
                alt={portrait.altText}
                width={portrait.width}
                height={portrait.height}
                priority
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
            {portrait.credit ? (
              <p className="text-right text-xs uppercase tracking-[0.22em] text-stone-500">© {portrait.credit}</p>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
