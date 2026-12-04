import type { Metadata } from "next"
import { CtaBand } from "@/components/cta-band"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { SolutionCard } from "@/components/solution-card"
import { solutions } from "@/content/solutions"

export const metadata: Metadata = {
  title: "Business Software Solutions in Kenya",
  description:
    "ERPNext, accounting, HR and payroll, inventory, POS, CRM, fleet, property, healthcare and school systems, implemented for businesses in Kenya by NexaGen Solutions.",
  alternates: { canonical: "/solutions" },
}

export default function SolutionsPage() {
  return (
    <>
      <PageHero image="/images/photos/tablet-finance-report.jpg"
        eyebrow="Solutions"
        title="Systems for every part of your business"
        text="Start with one. Add the rest later, on the same data."
        crumbs={[{ label: "Home", href: "/" }, { label: "Solutions", href: "/solutions" }]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-page">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 3) * 60}>
                <SolutionCard s={s} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
