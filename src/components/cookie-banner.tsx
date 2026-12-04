"use client"

import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { LuCookie } from "react-icons/lu"
import { OPEN_SETTINGS_EVENT, openConsentSettings, readConsent, saveConsent, type Consent } from "@/lib/consent"

/**
 * Asks once for consent to optional cookies (today only Google Maps can set any). Not a wall: the
 * page stays usable while it's open. "Cookie settings" in the footer brings it back.
 *
 * It's part of the page's HTML, so it shows with the first paint. For people who have already chosen,
 * a tiny script in <head> marks <html data-consent-set> and CSS keeps the banner hidden, so it never flashes.
 */
export function CookieBanner() {
  const [open, setOpen] = useState(true)
  const [reopened, setReopened] = useState(false)
  const [current, setCurrent] = useState<Consent | null>(null)
  const acceptRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const choice = readConsent()
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the saved choice only exists in the browser
    setCurrent(choice)
    if (choice) setOpen(false)
    const reopen = () => {
      setCurrent(readConsent())
      setReopened(true)
      setOpen(true)
    }
    window.addEventListener(OPEN_SETTINGS_EVENT, reopen)
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, reopen)
  }, [])

  // While reopened from "Cookie settings", the WhatsApp button on phones steps aside (see globals.css).
  useEffect(() => {
    document.documentElement.toggleAttribute("data-consent-open", open && reopened)
    if (open && reopened) acceptRef.current?.focus()
  }, [open, reopened])

  const choose = (choice: Consent) => {
    saveConsent(choice)
    document.documentElement.setAttribute("data-consent-set", "")
    setCurrent(choice)
    setReopened(false)
    setOpen(false)
  }

  if (!open) return null
  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-text"
      data-reopened={reopened || undefined}
      className="consent-banner fixed inset-x-3 bottom-3 z-[45] animate-rise sm:inset-x-auto sm:left-6 sm:w-[26rem] md:bottom-6"
    >
      <div className="rounded-sm border-t-2 border-t-mint bg-white p-5 shadow-lift ring-1 ring-black/5 sm:p-6">
        <div className="flex items-start gap-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-sm bg-mint-100 text-mint-800">
            <LuCookie className="size-6" aria-hidden />
          </span>
          <div>
            <h2 id="cookie-title" className="text-lg">Your privacy</h2>
            <p id="cookie-text" className="mt-1.5 text-sm leading-relaxed text-slate">
              We don&apos;t use tracking or advertising cookies. With your permission, we&apos;ll also show Google Maps, which may set its own cookies.{" "}
              <Link href="/cookie-policy" className="font-semibold text-forest underline underline-offset-2">
                Cookie Policy
              </Link>
            </p>
            {reopened && current && (
              <p className="mt-2 text-xs text-muted">
                Current choice: <strong className="text-ink">{current === "accepted" ? "accepted" : "essential only"}</strong>
              </p>
            )}
          </div>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => choose("rejected")}
            className="min-h-11 whitespace-nowrap border border-line px-3 text-[0.68rem] font-semibold uppercase tracking-[0.1em] sm:px-4 sm:text-[0.72rem] sm:tracking-[0.14em] text-ink transition-colors hover:border-forest hover:text-forest"
          >
            Essential only
          </button>
          <button
            ref={acceptRef}
            type="button"
            onClick={() => choose("accepted")}
            className="min-h-11 whitespace-nowrap bg-mint-100 px-3 text-[0.68rem] font-semibold uppercase tracking-[0.1em] sm:px-4 sm:text-[0.72rem] sm:tracking-[0.14em] text-mint-800 transition-colors hover:bg-mint-200"
          >
            Accept all
          </button>
        </div>
      </div>
    </div>
  )
}

/** Footer link that reopens the banner. */
export function CookieSettingsLink({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openConsentSettings} className={className}>
      Cookie settings
    </button>
  )
}
