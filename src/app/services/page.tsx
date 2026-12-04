import type { Metadata } from "next"
import Image from "next/image"
import { LuCheck } from "react-icons/lu"
import { ButtonLink } from "@/components/button"
import { cn } from "@/components/cn"
import { CtaBand } from "@/components/cta-band"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { process, serviceGroups } from "@/content/company"
import { demoHref } from "@/content/site"

export const metadata: Metadata = {
  title: "Services: ERP Consulting, Software Development, Integrations and Websites",
  description:
    "ERP consulting and implementation, business process analysis, ERPNext customisation, custom software, API integrations, workflow automation, websites and e-commerce in Kenya.",
  alternates: { canonical: "/services" },
}

export default function ServicesPage() {
  return (
    <>
      <PageHero image="/images/photos/coding-overhead.jpg"
        eyebrow="Services"
        title="Consulting, development and support, end to end"
        text="We make the software fit your business, and keep it working."
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }]}
      >
        <ButtonLink href={demoHref} variant="light">Book a demo</ButtonLink>
      </PageHero>


      <div className="py-6 sm:py-10">
        {serviceGroups.map((g, n) => (
          <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-24 py-12 sm:py-16">
            <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
              <Reveal className={cn("relative aspect-[3/2] overflow-hidden rounded-sm bg-paper", n % 2 === 1 && "lg:order-2")}>
                <Image src={g.image} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                <span className="absolute left-0 top-0 grid size-14 place-items-center bg-white text-mint-800">
                  <g.icon className="size-6" aria-hidden />
                </span>
              </Reveal>
              <Reveal delay={100}>
                <p className="eyebrow">{String(n + 1).padStart(2, "0")} · Service</p>
                <h2 id={`${g.id}-title`} className="mt-4 text-3xl sm:text-[2.2rem]">{g.title}</h2>
                <p className="mt-4 text-lg text-slate">{g.text}</p>
                <ul className="mt-8 divide-y divide-line border-y border-line">
                  {g.items.map((it) => (
                    <li key={it.title} className="flex gap-4 py-4">
                      <LuCheck className="mt-1 size-4 shrink-0 text-mint-600" aria-hidden />
                      <span>
                        <span className="block font-semibold text-ink">{it.title}</span>
                        <span className="mt-0.5 block text-[0.95rem] text-muted">{it.text}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                {g.link && (
                  <ButtonLink href={g.link.href} variant="text" className="mt-7">{g.link.label}</ButtonLink>
                )}
              </Reveal>
            </div>
          </section>
        ))}
      </div>

      {/* How we work (was the separate "Our approach" page) */}
      <section id="approach" aria-labelledby="approach-title" className="scroll-mt-24 border-t border-line bg-white py-20 sm:py-24">
        <div className="container-page">
          <SectionHeading eyebrow="How we work" title="Five clear steps, from audit to support" />
          <p className="mt-4 max-w-2xl text-lg text-slate">You approve the plan before we build.</p>
          <ol className="mt-12 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {process.map((p, i) => (
              <li key={p.title} className="flex flex-col bg-white p-6">
                <span className="flex items-center justify-between">
                  <span className="grid size-10 place-items-center rounded-sm bg-mint-100 text-mint-800">
                    <p.icon className="size-5" aria-hidden />
                  </span>
                  <span className="text-2xl font-semibold text-line">{String(i + 1).padStart(2, "0")}</span>
                </span>
                <h3 className="mt-5 text-base">{p.title}</h3>
                <p className="mt-2 flex-1 text-[0.95rem] text-slate">{p.text}</p>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-mint-600">{p.duration}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand title="Not sure which service you need?" text="Tell us the problem. We'll suggest the simplest fix." />
    </>
  )
}
