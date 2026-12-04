import { FaLinkedinIn, FaWhatsapp, FaXTwitter } from "react-icons/fa6"
import { cn } from "./cn"
import { site } from "@/content/site"

const icons = { LinkedIn: FaLinkedinIn, X: FaXTwitter } as const

/** NexaGen's real channels as round icon buttons: LinkedIn, X and WhatsApp. */
export function SocialLinks({ className, tone = "light" }: { className?: string; tone?: "light" | "dark" }) {
  const links = [
    ...site.social.map((s) => ({ ...s, icon: icons[s.label as keyof typeof icons] })),
    { label: "WhatsApp", href: `https://wa.me/${site.whatsapp}`, icon: FaWhatsapp },
  ]
  return (
    <ul className={cn("flex gap-3", className)}>
      {links.map((s) => (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`NexaGen Solutions on ${s.label}`}
            title={s.label}
            className={cn(
              "grid size-10 place-items-center rounded-full transition-colors",
              tone === "light" ? "bg-mint-100 text-mint-800 hover:bg-forest hover:text-white" : "bg-white/10 text-white hover:bg-mint hover:text-ink",
            )}
          >
            <s.icon className="size-4" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  )
}
