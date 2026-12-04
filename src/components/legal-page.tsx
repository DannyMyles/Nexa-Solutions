import { PageHero } from "./page-hero"

/** Shell for legal pages: plain hero, then readable long-form text. */
export function LegalPage({ title, updated, image, children }: { title: string; updated: string; image?: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero eyebrow="Legal" image={image} title={title} text={`Last updated ${updated}`} crumbs={[{ label: "Home", href: "/" }, { label: title }]} />
      <section className="py-16 sm:py-20">
        <div className="container-page">
          <article className="prose-ng mx-auto max-w-3xl">{children}</article>
        </div>
      </section>
    </>
  )
}
