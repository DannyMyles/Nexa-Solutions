import type { Metadata } from "next"
import Image from "next/image"
import { LuArrowUpRight } from "react-icons/lu"
import { ClientLogos } from "@/components/client-logos"
import { CtaBand } from "@/components/cta-band"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { projects } from "@/content/company"

export const metadata: Metadata = {
  title: "Our Work",
  description: "Clients and projects delivered by NexaGen Solutions: ERPNext systems, staff portals, integrations and websites for Kenyan organisations.",
  alternates: { canonical: "/work" },
}

export default function WorkPage() {
  return (
    <>
      <PageHero image="/images/photos/tablet-chart.jpg"
        eyebrow="Our work"
        title="Systems in daily use by real businesses"
        text="What we've built for our clients."
        crumbs={[{ label: "Home", href: "/" }, { label: "Our work", href: "/work" }]}
      />

      <section className="py-20 sm:py-24">
        <div className="container-page space-y-8">
          {projects.map((p) => (
            <Reveal key={p.client} className="grid gap-8 rounded-sm border border-line bg-white p-7 sm:p-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-14">
              <div>
                <div className="flex h-16 items-center">
                  <Image src={p.logo} alt={p.client} width={260} height={90} unoptimized={p.logo.endsWith(".svg")} className="h-auto max-h-14 w-auto max-w-[13rem] object-contain mix-blend-multiply" />
                </div>
                <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-mint-600">{p.sector}</p>
                {p.status && <p className="mt-2 inline-block bg-paper px-2 py-1 text-xs font-semibold text-muted">{p.status}</p>}
                {p.url && (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-ink">
                    Visit website <LuArrowUpRight className="size-4" aria-hidden />
                  </a>
                )}
              </div>
              <div>
                <h2 className="text-2xl">{p.title}</h2>
                <p className="mt-3 text-lg text-slate">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section aria-labelledby="work-clients" className="border-y border-line bg-white py-12">
        <h2 id="work-clients" className="eyebrow block text-center">All organisations we&apos;ve worked with</h2>
        <ClientLogos className="mt-6" />
      </section>

      <CtaBand />
    </>
  )
}
