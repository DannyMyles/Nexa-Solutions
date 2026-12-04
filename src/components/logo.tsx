import Image from "next/image"
import Link from "next/link"
import { cn } from "./cn"

/**
 * The NexaGen logo, laid out like the Quality Care logo: the N mark, "NexaGen Solutions" and the tagline
 * underneath. It's one SVG file per tone, built by scripts/build-logo.py (white name over dark photos).
 */
export function Logo({ className, size = "md", tone = "dark" }: { className?: string; size?: "md" | "lg"; tone?: "dark" | "light" }) {
  return (
    <Link href="/" className={cn("flex shrink-0 items-center", className)} aria-label="NexaGen Solutions home">
      <Image
        src={tone === "light" ? "/images/brand/nexagen-logo-light.svg" : "/images/brand/nexagen-logo.svg"}
        alt="NexaGen Solutions – Innovate. Integrate. Elevate."
        width={384}
        height={64}
        unoptimized
        priority
        className={cn("w-auto", size === "lg" ? "h-14" : "h-10 sm:h-11")}
      />
    </Link>
  )
}
