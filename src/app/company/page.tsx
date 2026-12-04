import type { Metadata } from "next"
import { ButtonLink } from "@/components/button"
import { CtaBand } from "@/components/cta-band"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { demoHref } from "@/content/site"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "NexaGen Solutions is a Nairobi technology company implementing ERPNext, building custom business software and integrations for businesses in Kenya and East Africa.",
  alternates: { canonical: "/company" },
}


/** NICE: what each value means in practice for a client. */
const values = [
  { letter: "N", title: "Need-centric", text: "We start by auditing how you work, then build only what your business needs." },
  { letter: "I", title: "Innovation", text: "We use what works today, from M-Pesa to eTIMS to automation, to take manual work away." },
  { letter: "C", title: "Collaboration", text: "Your team shapes the design, approves the plan and learns the system with us." },
  { letter: "E", title: "Excellence", text: "Every change is tested with your own data before it goes live." },
]

export default function AboutPage() {
  return (
    <>
      <PageHero image="/images/photos/team-table-overhead.jpg"
        eyebrow="About NexaGen"
        title={<>Simplify operations. Scale faster. <span className="text-mint">Stay in control.</span></>}
        text="A Nairobi team that helps businesses run on better systems."
        crumbs={[{ label: "Home", href: "/" }, { label: "About us", href: "/company" }]}
      >
        <ButtonLink href={demoHref} variant="light">Book a demo</ButtonLink>
        <ButtonLink href="/#work" variant="outline-light" arrow={false}>See our work</ButtonLink>
      </PageHero>

      <section className="bg-white py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Who we are" title="Your business systems partner, from first audit to long-term support." />
            <p className="mt-6 text-lg text-slate">
              We implement ERPNext, build custom software, and connect it to M-Pesa, KRA eTIMS and the services you already use.
            </p>
          </div>
          <dl className="divide-y divide-line self-center border-y border-line">
            {[
              { k: "Our mission", v: "Make enterprise-grade ERP practical for growing businesses across Africa." },
              { k: "Our vision", v: "Be the ERPNext partner African businesses trust most." },
            ].map((m, i) => (
              <Reveal key={m.k} delay={i * 100} className="py-7">
                <dt className="eyebrow">{m.k}</dt>
                <dd className="mt-3 text-xl font-medium leading-snug text-ink sm:text-2xl">{m.v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section aria-labelledby="values-title" className="py-20 sm:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Our values</p>
            <h2 id="values-title" className="mt-3 text-[1.75rem] sm:text-[2.1rem] lg:text-[2.4rem]">
              We are <span className="text-mint">NICE</span>
            </h2>
            <p className="mt-5 max-w-md text-[1.05rem] text-muted">Four habits that shape every project, from the first audit to long-term support.</p>
          </div>
          <ul className="divide-y divide-line border-y border-line">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 70} className="flex gap-6 py-7 sm:gap-8">
                <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-sm bg-mint-100 text-2xl font-semibold text-mint-800 sm:size-16 sm:text-[1.7rem]">
                  {v.letter}
                </span>
                <span>
                  <h3 className="text-lg sm:text-xl">
                    <span className="text-mint-600">{v.title.charAt(0)}</span>
                    {v.title.slice(1)}
                  </h3>
                  <p className="mt-1.5 text-slate">{v.text}</p>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
