import Link from "next/link";

import { Container } from "@/components/primitives/container";
import { CopyBlockNote } from "@/components/primitives/copy-block-note";
import { repertoirePageContent } from "@/content/repertoire";

export function RepertoirePage() {
  return (
    <section className="py-16 lg:py-20">
      <Container>
        <div className="space-y-12">
          <header className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.28em] text-bronze">{repertoirePageContent.eyebrow}</p>
              <h1 className="max-w-[12ch] font-display text-5xl text-ink sm:text-6xl">{repertoirePageContent.title}</h1>
              <div className="max-w-prose">
                <CopyBlockNote block={repertoirePageContent.intro} />
              </div>
            </div>

            <aside className="rounded-[2rem] border border-stone-200/80 bg-white/90 p-6 shadow-card sm:p-8">
              <p className="text-sm uppercase tracking-[0.24em] text-bronze">{repertoirePageContent.purposeHeading}</p>
              <p className="mt-4 text-base leading-8 text-stone-700">{repertoirePageContent.purposeText}</p>
            </aside>
          </header>

          <div className="grid gap-6 lg:grid-cols-2">
            {repertoirePageContent.categories.map((category) => (
              <article
                key={category.title}
                className="rounded-[2rem] border border-white/70 bg-white/92 p-6 shadow-card sm:p-8"
              >
                <div className="space-y-4">
                  <div>
                    <h2 className="font-display text-3xl text-ink">{category.title}</h2>
                    <p className="mt-3 text-base leading-7 text-stone-700">{category.description}</p>
                  </div>
                  <ul className="space-y-3 border-t border-stone-200 pt-5 text-base leading-7 text-stone-700">
                    {category.items.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-2 w-2 rounded-full bg-bronze/70" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>

          <section className="grid gap-6 rounded-[2.2rem] border border-stone-200/80 bg-[linear-gradient(180deg,rgba(255,253,250,0.98),rgba(246,239,229,0.94))] p-6 shadow-card sm:p-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="space-y-4">
              <h2 className="font-display text-3xl text-ink">{repertoirePageContent.planningNotesHeading}</h2>
              <ul className="space-y-3 text-base leading-7 text-stone-700">
                {repertoirePageContent.planningNotes.map((note) => (
                  <li key={note} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-bronze/70" aria-hidden="true" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={repertoirePageContent.ctaHref}
              className="inline-flex items-center rounded-full bg-ink px-6 py-3 text-sm uppercase tracking-[0.18em] text-white transition hover:bg-bronze focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bronze"
            >
              {repertoirePageContent.ctaLabel}
            </Link>
          </section>
        </div>
      </Container>
    </section>
  );
}
