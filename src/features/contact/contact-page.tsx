import Image from "next/image";

import { contactPageContent } from "@/content/contact";
import { ContactForm } from "@/components/forms/contact-form";
import { Container } from "@/components/primitives/container";
import { CopyBlockNote } from "@/components/primitives/copy-block-note";
import { getAsset } from "@/lib/asset-registry";

export function ContactPage() {
  const portrait = getAsset(contactPageContent.portraitAssetId);

  return (
    <section className="py-16">
      <Container>
        <div className="space-y-10">
          <header className="max-w-3xl space-y-4">
            <p className="text-sm uppercase tracking-[0.28em] text-bronze">Contact</p>
            <h1 className="font-display text-5xl text-ink">{contactPageContent.heading}</h1>
            <div className="max-w-prose">
              <CopyBlockNote
                block={contactPageContent.intro}
                placeholderText="Use this page to send a booking enquiry and share the details Bianca will need."
              />
            </div>
          </header>

          <div className="grid gap-8 xl:grid-cols-[0.82fr_1.18fr] xl:items-start">
            <div className="space-y-6">
              <div className="overflow-hidden rounded-[2rem] bg-white shadow-card">
                <Image
                  src={portrait.runtimePath}
                  alt={portrait.altText}
                  width={portrait.width}
                  height={portrait.height}
                  priority
                  sizes="(min-width: 1280px) 32vw, 100vw"
                  className="h-full w-full object-cover"
                />
              </div>

              <aside className="rounded-[2rem] border border-stone-200/80 bg-white/85 p-6 shadow-card">
                <h2 className="font-display text-2xl text-ink">Before you begin</h2>
                <p className="mt-3 text-base leading-7 text-stone-700">
                  Share your event date, venue, and any repertoire ideas in the message field. The form checks the
                  essentials before sending and will tell you clearly if online delivery still needs to be configured.
                </p>
              </aside>
            </div>

            <div className="rounded-[2rem] bg-white p-6 shadow-card sm:p-8">
              <ContactForm submitLabel={contactPageContent.submitLabel} />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
