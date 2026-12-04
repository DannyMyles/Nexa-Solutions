import type { Metadata } from "next"
import Link from "next/link"
import { PageHero } from "@/components/page-hero"
import { company, servicesNav } from "@/content/site"
import { solutions } from "@/content/solutions"
import { integrations } from "@/content/integrations"

export const metadata: Metadata = {
  title: "Sitemap",
  description: "Every page on the NexaGen Solutions website: solutions, services, integrations, company pages, contact details and policies.",
  alternates: { canonical: "/sitemap" },
}

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: "NexaGen",
    links: [{ label: "Home", href: "/" }, ...company.map((c) => ({ label: c.label, href: c.href })), { label: "Contact", href: "/contact" }, { label: "Book a demo", href: "/contact?intent=demo" }],
  },
  { title: "Solutions", links: [{ label: "All solutions", href: "/solutions" }, ...solutions.map((s) => ({ label: s.name, href: `/solutions/${s.slug}` }))] },
  { title: "Services", links: [{ label: "All services", href: "/services" }, ...servicesNav.filter((s) => s.href !== "/integrations").map((s) => ({ label: s.label, href: s.href }))] },
  { title: "Integrations", links: [{ label: "All integrations", href: "/integrations" }, ...integrations.map((i) => ({ label: i.name, href: `/integrations/${i.slug}` }))] },
  {
    title: "Policies",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms and Conditions", href: "/terms-and-conditions" },
      { label: "Cookie Policy", href: "/cookie-policy" },
    ],
  },
]

export default function SitemapPage() {
  return (
    <>
      <PageHero eyebrow="Sitemap" image="/images/photos/website-laptop.jpg" title="Every page, in one place" crumbs={[{ label: "Home", href: "/" }, { label: "Sitemap" }]} />
      <section className="container-page grid gap-x-12 gap-y-14 py-20 sm:grid-cols-2 sm:py-24 lg:grid-cols-3">
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h2 className="eyebrow">{c.title}</h2>
            <ul className="mt-5 divide-y divide-line border-y border-line">
              {c.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block py-3 text-ink transition-colors hover:text-forest">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </section>
    </>
  )
}
