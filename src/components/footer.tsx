import Link from "next/link"
import { CookieSettingsLink } from "./cookie-banner"
import { Logo } from "./logo"
import { SocialLinks } from "./social-links"
import { demoHref, site } from "@/content/site"
import { solutions } from "@/content/solutions"

const companyLinks = [
  { label: "About us", href: "/company" },
  { label: "How we work", href: "/services#approach" },
  { label: "Our work", href: "/#work" },
  { label: "Services", href: "/services" },
  { label: "Integrations", href: "/integrations" },
  { label: "Book a demo", href: demoHref },
]

export function Footer() {
  return (
    <footer className="border-t border-line bg-white text-slate">
      <div className="container-page grid gap-12 py-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <Logo />
          <p className="mt-6 max-w-sm text-lg font-medium leading-snug text-ink">
            Business systems that keep your numbers, people and operations in one place.
          </p>
          <SocialLinks className="mt-6" />
        </div>

        <nav aria-label="Company" className="lg:col-span-2">
          <h2 className="eyebrow">Company</h2>
          <ul className="mt-5 space-y-2.5 text-[0.92rem]">
            {companyLinks.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="transition-colors hover:text-forest">{i.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Solutions" className="lg:col-span-3">
          <h2 className="eyebrow">Solutions</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 text-[0.92rem] lg:grid-cols-1">
            {solutions.filter((s) => s.inMenu).map((s) => (
              <li key={s.slug}>
                <Link href={`/solutions/${s.slug}`} className="transition-colors hover:text-forest">{s.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/solutions" className="font-semibold text-forest hover:text-ink">All solutions</Link>
            </li>
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h2 className="eyebrow">Get in touch</h2>
          <ul className="mt-5 space-y-2.5 text-[0.92rem]">
            <li>
              <a href={site.phones[0].href} className="text-ink transition-colors hover:text-forest">{site.phones[0].display}</a>
            </li>
            <li>
              <a href={`mailto:${site.emails[0]}`} className="break-all text-ink transition-colors hover:text-forest">{site.emails[0]}</a>
            </li>
            <li>
              {site.address.line1}
              <br />
              {site.address.line2}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col gap-3 py-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}. {site.tagline}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/privacy-policy" className="hover:text-ink">Privacy</Link></li>
            <li><Link href="/terms-and-conditions" className="hover:text-ink">Terms</Link></li>
            <li><Link href="/cookie-policy" className="hover:text-ink">Cookies</Link></li>
            <li><Link href="/sitemap" className="hover:text-ink">Sitemap</Link></li>
            <li><CookieSettingsLink className="hover:text-ink" /></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
