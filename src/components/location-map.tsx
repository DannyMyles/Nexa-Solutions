"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { LuMapPin } from "react-icons/lu"
import { site } from "@/content/site"
import { CONSENT_EVENT, readConsent, type Consent } from "@/lib/consent"
import { cn } from "./cn"

/**
 * Google Maps can set cookies, so the map loads by itself only for visitors who accepted cookies
 * (see the cookie banner). Anyone else sees a placeholder, and "Show map" loads it for this visit.
 */
export function LocationMap({ className }: { className?: string }) {
  const [show, setShow] = useState(false)
  const q = encodeURIComponent(site.mapQuery)
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the saved choice only exists in the browser
    if (readConsent() === "accepted") setShow(true)
    const onChange = (e: Event) => setShow((e as CustomEvent<Consent>).detail === "accepted")
    window.addEventListener(CONSENT_EVENT, onChange)
    return () => window.removeEventListener(CONSENT_EVENT, onChange)
  }, [])
  return (
    <div className={cn("relative aspect-[4/3] w-full sm:aspect-[21/9] overflow-hidden rounded-lg border border-line bg-paper", className)}>
      {show ? (
        <iframe
          title="Map: NexaGen Solutions, Kofisi Riverside Drive, Nairobi"
          src={`https://www.google.com/maps?q=${q}&output=embed`}
          className="size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="flex size-full flex-col items-center justify-center gap-3 p-6 text-center">
          <LuMapPin className="size-8 text-mint-600" aria-hidden />
          <p className="font-semibold text-ink">{site.address.line1}, {site.address.line2}</p>
          <div className="flex flex-wrap justify-center gap-3 text-sm">
            <button type="button" onClick={() => setShow(true)} className="bg-mint-100 px-4 py-2 font-semibold text-mint-800 hover:bg-mint-200">
              Show map
            </button>
            <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noopener noreferrer" className="border border-line px-4 py-2 font-semibold text-ink hover:bg-white">
              Open in Google Maps
            </a>
          </div>
          <p className="text-xs text-muted">
            Loads Google Maps for this visit; Google may set cookies.{" "}
            <Link href="/cookie-policy" className="font-semibold text-forest underline underline-offset-2">
              Cookie Policy
            </Link>
          </p>
        </div>
      )}
    </div>
  )
}
