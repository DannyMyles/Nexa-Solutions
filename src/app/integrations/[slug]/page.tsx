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
import { integrationBySlug, integrations } from "@/content/integrations"

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => integrations.map((i) => ({ slug: i.slug }))

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const i = integrationBySlug((await params).slug)
  if (!i) return {}
  const url = `/integrations/${i.slug}`
  return {
    title: i.seoTitle,
    description: i.seoDescription,
    keywords: i.keywords,
    alternates: { canonical: url },
    openGraph: { title: `${i.seoTitle} | NexaGen Solutions`, description: i.seoDescription, url, images: [{ url: i.image, alt: i.imageAlt }] },
  }
}

export default async function IntegrationPage({ params }: Params) {
  const i = integrationBySlug((await params).slug)
  if (!i) notFound()

  return (
    <>
      <PageHero
        eyebrow="Integrations"
        title={i.seoTitle}
        text={i.short}
        image={i.image}
        crumbs={[{ label: "Home", href: "/" }, { label: "Integrations", href: "/integrations" }, { label: i.name, href: `/integrations/${i.slug}` }]}
      >
        <ButtonLink href={demoHref} variant="light">Book a demo</ButtonLink>
        <ButtonLink href="/contact" variant="outline-light" arrow={false}>Talk to us</ButtonLink>
      </PageHero>

      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="eyebrow">The problem</p>
            <p className="mt-4 text-xl font-medium leading-relaxed text-ink sm:text-2xl">{i.problem}</p>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow">What we deliver</p>
            <p className="mt-4 text-lg text-slate">{i.answer}</p>
            <ul className="mt-6 space-y-3">
              {i.benefits.slice(0, 4).map((b) => (
                <li key={b} className="flex gap-2.5 font-medium text-ink">
                  <LuCheck className="mt-1 size-4 shrink-0 text-mint-600" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="How it works" title="Three steps" />
          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {i.steps.map((s, n) => (
              <Reveal as="li" key={s.title} delay={n * 80} className="border-t-2 border-mint pt-6">
                <span className="text-sm font-semibold text-mint-600">0{n + 1}</span>
                <h3 className="mt-2 text-lg">{s.title}</h3>
                <p className="mt-2 text-slate">{s.text}</p>
              </Reveal>
            ))}
          </ol>
          {i.screen && <Screenshot src={i.screen.src} alt={i.screen.alt} caption={i.screen.caption} className="mt-14" />}
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="Questions" title="Common questions" />
          <FaqList faqs={i.faqs.slice(0, 3)} />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
