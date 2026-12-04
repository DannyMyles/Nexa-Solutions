import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { LuCheck } from "react-icons/lu"
import { ButtonLink } from "@/components/button"
import { CtaBand } from "@/components/cta-band"
import { FaqList } from "@/components/faq-list"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { Screenshot } from "@/components/screenshot"
import { SectionHeading } from "@/components/section-heading"
import { demoHref } from "@/content/site"
import { solutionBySlug, solutions } from "@/content/solutions"

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => solutions.map((s) => ({ slug: s.slug }))

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = solutionBySlug((await params).slug)
  if (!s) return {}
  const url = `/solutions/${s.slug}`
  return {
    title: s.seoTitle,
    description: s.seoDescription,
    keywords: s.keywords,
    alternates: { canonical: url },
    openGraph: { title: `${s.seoTitle} | NexaGen Solutions`, description: s.seoDescription, url, ...(s.image ? { images: [{ url: s.image, alt: s.imageAlt }] } : {}) },
  }
}

export default async function SolutionPage({ params }: Params) {
  const s = solutionBySlug((await params).slug)
  if (!s) notFound()

  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title={s.seoTitle}
        text={s.short}
        image={s.image}
        crumbs={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }, { label: s.name, href: `/solutions/${s.slug}` }]}
      >
        <ButtonLink href={demoHref} variant="light">Book a demo</ButtonLink>
        <ButtonLink href="/contact" variant="outline-light" arrow={false}>Talk to us</ButtonLink>
      </PageHero>

      {/* Problem and answer */}
      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow">The problem</p>
            <p className="mt-4 text-xl font-medium leading-relaxed text-ink sm:text-2xl">{s.problem}</p>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow">What we deliver</p>
            <p className="mt-4 text-lg text-slate">{s.answer}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {s.benefits.slice(0, 4).map((b) => (
                <li key={b} className="flex gap-2.5 font-medium text-ink">
                  <LuCheck className="mt-1 size-4 shrink-0 text-mint-600" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-white py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="Key capabilities" title="What's included" />
          <ul className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {s.capabilities.slice(0, 4).map((c, i) => (
              <Reveal as="li" key={c.title} delay={i * 60} className="border-t border-line pt-5">
                <h3 className="text-base">{c.title}</h3>
                <p className="mt-1.5 text-[0.95rem] text-slate">{c.text}</p>
              </Reveal>
            ))}
          </ul>
          {s.screen && <Screenshot src={s.screen.src} alt={s.screen.alt} caption={s.screen.caption} className="mt-14" />}
          {s.moreScreens && (
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {s.moreScreens.map((x, i) => (
                <Reveal key={x.src} delay={(i % 2) * 80}>
                  <Screenshot src={x.src} alt={x.alt} caption={x.caption} plain={x.plain} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="Questions" title="Common questions" />
          <FaqList faqs={s.faqs.slice(0, 3)} />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
