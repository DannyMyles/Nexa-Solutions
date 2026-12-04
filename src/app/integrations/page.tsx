import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { LuArrowRight } from "react-icons/lu"
import { cn } from "@/components/cn"
import { CtaBand } from "@/components/cta-band"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { integrations } from "@/content/integrations"

export const metadata: Metadata = {
  title: "ERPNext Integrations in Kenya: M-Pesa, KRA eTIMS and More",
  description:
    "Connect ERPNext to M-Pesa, KRA eTIMS, DigiTax, Gava Connect, payment gateways, biometric devices, NTSA and your own systems.",
  alternates: { canonical: "/integrations" },
}

export default function IntegrationsPage() {
  return (
    <>
      <PageHero image="/images/photos/network-cables.jpg"
        eyebrow="Services · Integrations"
        title="Your systems, talking to each other"
        text="Enter data once. It stays correct everywhere."
        crumbs={[{ label: "Home", href: "/" }, { label: "Integrations", href: "/integrations" }]}
      />
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {integrations.map((i, n) => (
              <Reveal as="li" key={i.slug} delay={(n % 4) * 60}>
                <Link
                  href={`/integrations/${i.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-sm border border-line bg-white transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-lift"
                >
                  <div className={cn("relative aspect-[16/10] overflow-hidden", i.logo ? "border-b border-line bg-white" : "bg-paper")}>
                    {i.logo ? (
                      <Image src={i.logo} alt={`${i.name} logo`} fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" className="object-contain p-[16%]" />
                    ) : (
                      <Image src={i.image} alt="" fill sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    )}
                    <span className="absolute left-3 top-3 grid size-9 place-items-center rounded-sm bg-white/95 text-mint-800 shadow-soft">
                      <i.icon className="size-[1.1rem]" aria-hidden />
                    </span>
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-3 p-5">
                    <span>
                      <span className="block font-semibold text-ink">{i.name}</span>
                      <span className="mt-1 block text-[0.92rem] leading-snug text-muted">{i.short}</span>
                    </span>
                    <LuArrowRight className="mt-1 size-5 shrink-0 text-mint-600 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Have a system that needs to talk to ERPNext?" text="If it has an API or an export, we can usually connect it." />
    </>
  )
}
