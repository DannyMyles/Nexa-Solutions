import { FaWhatsapp } from "react-icons/fa6"
import { site } from "@/content/site"

/** Floating WhatsApp link. A plain link (no script) so it works everywhere. */
export function WhatsAppButton() {
  const text = encodeURIComponent("Hello NexaGen, I'd like to talk about a business system.")
  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with NexaGen on WhatsApp"
      className="wa-widget group fixed bottom-5 right-5 z-40 flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lift transition-transform duration-300 hover:-translate-y-0.5 sm:bottom-7 sm:right-7"
    >
      <FaWhatsapp className="size-7" aria-hidden />
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap bg-ink px-3 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:block">
        Chat on WhatsApp
      </span>
    </a>
  )
}
