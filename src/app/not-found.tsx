import Link from "next/link"
import { ButtonLink } from "@/components/button"

const links = [
  { label: "Solutions", href: "/solutions" },
  { label: "Services", href: "/services" },
  { label: "Integrations", href: "/integrations" },
  { label: "About us", href: "/company" },
  { label: "Book a demo", href: "/contact?intent=demo" },
]

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-night pb-20 pt-36">
      <div className="container-page text-center">
        <p className="eyebrow text-mint-soft">Error 404</p>
        <h1 className="mt-4 text-4xl text-white sm:text-5xl">Page not found</h1>
        <p className="mx-auto mt-5 max-w-md text-lg text-white/80">This page doesn&apos;t exist or has moved. Try one of these instead.</p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" variant="light">Go to the homepage</ButtonLink>
          <ButtonLink href="/contact" variant="outline-light" arrow={false}>Contact us</ButtonLink>
        </div>
        <ul className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-semibold">
          {links.map((l) => (
            <li key={l.href}><Link href={l.href} className="text-mint-soft hover:text-white">{l.label}</Link></li>
          ))}
        </ul>
      </div>
    </section>
  )
}
