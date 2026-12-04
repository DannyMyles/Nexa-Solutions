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

      <section aria-labelledby="values-title" className="relative isolate overflow-hidden bg-night py-20 text-white sm:py-24">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_85%_0%,rgb(67_187_146/0.18),transparent)]" />
        <div className="container-page">
          <p className="eyebrow text-mint-soft">Our values</p>
          <h2 id="values-title" className="mt-4 text-3xl text-white sm:text-[2.4rem]">
            We are <span className="text-mint">NICE</span>
          </h2>
          <p className="mt-4 max-w-xl text-lg text-white/70">Four habits that shape every project, from the first audit to long-term support.</p>
          <ul className="mt-12 grid gap-px overflow-hidden rounded-sm border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 80} className="group relative bg-night p-6 transition-colors duration-500 hover:bg-[#0d4a47] sm:p-8">
                <span aria-hidden className="block bg-gradient-to-b from-mint to-mint/25 bg-clip-text text-6xl font-bold leading-none tracking-tight text-transparent sm:text-8xl">
                  {v.letter}
                </span>
                <span aria-hidden className="mt-5 block h-0.5 w-10 bg-mint transition-[width] duration-500 group-hover:w-20 sm:mt-7" />
                <h3 className="mt-5 text-lg text-white sm:text-xl">{v.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-white/70">{v.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
