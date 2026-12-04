import type { Metadata } from "next"
import { ContactForm } from "@/components/contact-form"
import { LocationMap } from "@/components/location-map"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { SocialLinks } from "@/components/social-links"
import { site } from "@/content/site"

export const metadata: Metadata = {
  title: "Contact Us and Book a Demo",
  description: "Book a guided demo or free consultation with NexaGen Solutions in Nairobi. Call +254 758 269 725, email info@nexagensolutions.com or message us on WhatsApp.",
  alternates: { canonical: "/contact" },
}

const intents = {
  demo: {
    eyebrow: "Book a demo",
    title: <>See it working on <span className="text-mint">your scenarios</span>.</>,
    text: "Tell us a little about your business. We'll arrange a guided demo shaped around how your team works.",
    formTitle: "Book a demo",
    formText: "We'll reply within one business day to agree a time.",
    service: "demo",
    message: "We would like a guided demo and to understand how the system fits our workflow.",
  },
  audit: {
    eyebrow: "Free consultation",
    title: <>Start with a <span className="text-mint">free discovery call</span>.</>,
    text: "Share your current setup and pain points. We'll map the gaps and recommend clear next steps, with no obligation.",
    formTitle: "Free consultation",
    formText: "We'll reply within one business day.",
    service: "audit",
    message: "",
  },
  default: {
    eyebrow: "Contact",
    title: <>Let&apos;s talk about <span className="text-mint">your business</span>.</>,
    text: "Questions, quotes or a demo: reach us by form, phone, email or WhatsApp.",
    formTitle: "Send an enquiry",
    formText: "We'll reply within one business day.",
    service: "",
    message: "",
  },
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ intent?: string }> }) {
  const { intent } = await searchParams
  const c = intent === "demo" ? intents.demo : intent === "audit" ? intents.audit : intents.default

  return (
    <>
      <PageHero image="/images/photos/phone-office.jpg"
        imagePosition="center 50%" eyebrow={c.eyebrow} title={c.title} text={c.text} crumbs={[{ label: "Home", href: "/" }, { label: "Contact", href: "/contact" }]} />

      <section className="py-20 sm:py-24">
        <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            <dl className="space-y-10">
              <div>
                <dt className="eyebrow">Call us</dt>
                {site.phones.map((p) => (
                  <dd key={p.href} className="mt-2">
                    <a href={p.href} className="text-2xl font-semibold tracking-tight text-ink hover:text-forest">{p.display}</a>
                  </dd>
                ))}
              </div>
              <div>
                <dt className="eyebrow">Email us</dt>
                {site.emails.map((e) => (
                  <dd key={e} className="mt-2">
                    <a href={`mailto:${e}`} className="text-lg text-ink [overflow-wrap:anywhere] hover:text-forest">{e}</a>
                  </dd>
                ))}
              </div>
              <div>
                <dt className="eyebrow">Visit us</dt>
                <dd className="mt-2 text-lg text-ink">{site.address.line1}, {site.address.line2}</dd>
                {site.hours.map((h) => (
                  <dd key={h} className="mt-1 text-slate">{h}</dd>
                ))}
              </div>
              <div>
                <dt className="eyebrow">Follow us</dt>
                <dd className="mt-3"><SocialLinks /></dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-7 lg:col-start-6">
            <p className="eyebrow">{c.formTitle}</p>
            <h2 className="mt-4 text-3xl sm:text-4xl">How can we help?</h2>
            <div className="mt-10">
              <ContactForm key={c.service} plain initialService={c.service} initialMessage={c.message} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-page pb-20">
        <h2 className="sr-only">Find us</h2>
        <LocationMap />
      </section>
    </>
  )
}
