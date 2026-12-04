import { LuPhone } from "react-icons/lu"
import { ButtonLink } from "./button"
import { Reveal } from "./reveal"
import { demoHref, site } from "@/content/site"

/** Closing call to action, laid out like the Quality Care site: a light band with a centred
 * message, a main and a secondary choice, and a phone number underneath. */
export function CtaBand({
  title = "Ready to see it working?",
  text = "Book a free demo shaped around your business, or tell us what you need and we'll suggest where to start.",
}: {
  title?: string
  text?: string
}) {
  return (
    <section className="cta-band border-t border-line py-20 sm:py-24">
      <div className="container-page text-center">
        <Reveal className="mx-auto max-w-3xl">
          <p className="eyebrow">Let&apos;s talk</p>
          <h2 className="mt-5 text-3xl sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-slate">{text}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href={demoHref}>Book a demo</ButtonLink>
            <ButtonLink href="/contact" variant="outline" arrow={false}>Send an enquiry</ButtonLink>
          </div>
          <a href={site.phones[0].href} className="mt-8 inline-flex items-center gap-2 text-slate transition-colors hover:text-ink">
            <LuPhone className="size-4" aria-hidden /> Or call {site.phones[0].display}
          </a>
        </Reveal>
      </div>
    </section>
  )
}
