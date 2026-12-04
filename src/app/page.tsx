import Image from "next/image"
import Link from "next/link"
import { LuArrowRight } from "react-icons/lu"
import { ButtonLink } from "@/components/button"
import { ClientLogos } from "@/components/client-logos"
import { CtaBand } from "@/components/cta-band"
import { Reveal } from "@/components/reveal"
import { Screenshot } from "@/components/screenshot"
import { SectionHeading } from "@/components/section-heading"
import { SolutionCard } from "@/components/solution-card"
import { projects, reasons } from "@/content/company"
import { demoHref } from "@/content/site"
import { solutions } from "@/content/solutions"

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[min(78svh,44rem)] items-center overflow-hidden bg-night pb-16 pt-32 sm:pb-20 sm:pt-36">
        <Image src="/images/photos/dashboard-hands.jpg" alt="" fill priority sizes="100vw" className="-z-20 animate-kenburns object-cover object-[80%_0%]" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/40 to-black/25" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/60 via-black/25 to-transparent" />
        <div className="container-page w-full">
          <div className="max-w-2xl">
            <p className="eyebrow animate-rise text-mint-soft">ERPNext · Custom software · Integrations</p>
            <h1 className="mt-5 animate-rise text-[2.35rem] leading-[1.08] text-white [animation-delay:100ms] sm:text-5xl lg:text-[3.6rem]">
              Run your whole business on <span className="text-mint">one connected system.</span>
            </h1>
            <p className="mt-7 max-w-xl animate-rise text-lg text-white/85 [animation-delay:200ms]">
              We implement ERPNext, build custom software and connect it to M-Pesa and KRA eTIMS, so you see every number in real time.
            </p>
            <div className="mt-10 flex animate-rise flex-col gap-3 [animation-delay:300ms] sm:flex-row">
              <ButtonLink href={demoHref} variant="light">Book a demo</ButtonLink>
              <ButtonLink href="/solutions" variant="outline-light" arrow={false}>Explore solutions</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      {/* Clients */}
      <section aria-labelledby="clients-title" className="border-y border-line bg-white py-10">
        <h2 id="clients-title" className="eyebrow block text-center">Organisations we&apos;ve worked with</h2>
        <ClientLogos className="mt-6" />
      </section>

      {/* Solutions */}
      <section className="bg-white py-24 sm:py-28">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Solutions" title="Systems for every part of the business" />
            <ButtonLink href="/solutions" variant="text">All solutions</ButtonLink>
          </div>
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {solutions.filter((x) => x.inMenu).map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 3) * 60}>
                <SolutionCard s={s} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Why NexaGen */}
      <section className="py-24 sm:py-28">
        <div className="container-page grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading eyebrow="Why NexaGen" title="A partner, not just a vendor." />
            <ul className="mt-10 space-y-7">
              {reasons.slice(0, 3).map((r, i) => (
                <Reveal as="li" key={r.title} delay={i * 60} className="flex gap-5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-mint-100 text-mint-800">
                    <r.icon className="size-5" aria-hidden />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{r.title}</span>
                    <span className="mt-1 block text-slate">{r.text}</span>
                  </span>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal delay={120}>
            <Screenshot src="/images/screens/erpnext-accounting.webp" alt="ERPNext profit and loss report with income, expense and net profit chart" caption="ERPNext · Profit and loss report" />
          </Reveal>
        </div>
      </section>

      {/* Our work */}
      <section className="bg-white py-24 sm:py-28">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading eyebrow="Our work" title="Recent projects" />
            <ButtonLink href="/work" variant="text">See our work</ButtonLink>
          </div>
          <ul className="mt-14 grid gap-5 lg:grid-cols-2">
            {projects.slice(0, 4).map((p, i) => (
              <Reveal as="li" key={p.client} delay={(i % 2) * 80} className="min-w-0">
                <Link href="/work" className="group relative flex h-full min-w-0 flex-col items-start gap-4 rounded-sm border border-line/70 bg-white p-5 transition-[box-shadow,border-color] duration-300 hover:border-mint/50 hover:shadow-soft sm:flex-row sm:items-center sm:gap-6 sm:p-6">
                  <span className="grid h-20 w-36 shrink-0 place-items-center rounded-sm bg-mist p-3 sm:h-24 sm:w-40 sm:p-4">
                    <Image src={p.logo} alt={p.client} width={220} height={80} unoptimized={p.logo.endsWith(".svg")} className="h-auto max-h-14 w-auto max-w-full object-contain mix-blend-multiply" />
                  </span>
                  <span className="min-w-0 flex-1 pr-8 sm:pr-0">
                    <span className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.14em] text-mint-600">
                      {p.sector}
                      {p.status && <span className="bg-paper px-2 py-0.5 normal-case tracking-normal text-muted">{p.status}</span>}
                    </span>
                    <span className="mt-2 block text-lg font-semibold leading-snug text-ink">{p.title}</span>
                  </span>
                  <LuArrowRight className="absolute bottom-6 right-5 size-5 shrink-0 text-mint-600 transition-transform duration-300 group-hover:translate-x-1 sm:static" aria-hidden />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
