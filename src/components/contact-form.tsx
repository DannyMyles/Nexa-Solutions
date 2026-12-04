"use client"

import { useState } from "react"
import { LuCheck, LuLoaderCircle, LuSend } from "react-icons/lu"
import { serviceGroups } from "@/data/services"
import { site } from "@/content/site"
import { cn } from "./cn"

type Props = {
  initialService?: string
  initialMessage?: string
  title?: string
  description?: string
  /** No card or heading: the page supplies them. */
  plain?: boolean
}

type Fields = { name: string; email: string; phone: string; company: string; service: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = "Please enter your name."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = "Please enter a valid email address."
  if (f.phone.trim() && !/^\+?[\d\s()-]{9,16}$/.test(f.phone.trim())) e.phone = "Please enter a valid phone number, e.g. +254 712 345 678."
  if (!f.service) e.service = "Please choose what you're interested in."
  if (f.message.trim().length < 10) e.message = "Please tell us a little more (at least 10 characters)."
  return e
}

/**
 * Enquiry form. Posts to NexaGen's ERP (same endpoint and payload as before), with inline
 * validation and a fallback to email or WhatsApp if sending fails.
 */
export function ContactForm({
  initialService = "",
  initialMessage = "",
  title = "Send us a message",
  description = "Tell us what you need and we'll reply within one business day.",
  plain = false,
}: Props) {
  const [fields, setFields] = useState<Fields>({ name: "", email: "", phone: "", company: "", service: initialService, message: initialMessage })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle")

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFields((f) => ({ ...f, [name]: value }))
    if (errors[name as keyof Fields]) setErrors((x) => ({ ...x, [name]: undefined }))
  }

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const found = validate(fields)
    setErrors(found)
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0]
      ;(e.currentTarget.elements.namedItem(first) as HTMLElement | null)?.focus()
      return
    }
    setStatus("sending")
    try {
      const res = await fetch(site.contactEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          data: {
            full_name: fields.name.trim(),
            email_address: fields.email.trim(),
            phone_number: fields.phone.trim(),
            company_name: fields.company.trim(),
            service: fields.service,
            message: fields.message.trim(),
          },
        }),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus("sent")
    } catch {
      setStatus("failed")
    }
  }

  const input =
    "w-full rounded-sm border bg-white px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-forest focus:outline-none focus:ring-2 focus:ring-mint/25"
  const field = (name: keyof Fields) => ({
    id: name,
    name,
    value: fields[name],
    onChange: set,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    className: cn(input, errors[name] ? "border-red-500" : "border-line"),
  })
  const label = "mb-2 block text-sm font-semibold text-ink"
  const err = (name: keyof Fields) =>
    errors[name] && (
      <p id={`${name}-error`} className="mt-1.5 text-sm text-red-700">
        {errors[name]}
      </p>
    )

  if (status === "sent") {
    return (
      <div className="rounded-sm border border-line bg-white p-8 text-center shadow-soft sm:p-12" role="status">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-mint-100 text-mint-800">
          <LuCheck className="size-7" aria-hidden />
        </span>
        <h2 className="mt-6 text-2xl">Thank you, {fields.name.split(" ")[0]}.</h2>
        <p className="mx-auto mt-3 max-w-md text-slate">Your message has reached us. We&apos;ll reply to {fields.email} within one business day.</p>
      </div>
    )
  }

  return (
    <div className={plain ? "" : "rounded-sm border border-line bg-white p-6 shadow-soft sm:p-10"}>
      {!plain && (
        <>
          <h2 className="text-2xl">{title}</h2>
          <p className="mt-2 text-slate">{description}</p>
        </>
      )}

      <form onSubmit={submit} noValidate className={plain ? "space-y-5" : "mt-8 space-y-5"}>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="name" className={label}>Full name *</label>
            <input type="text" autoComplete="name" placeholder="Jane Wanjiku" {...field("name")} />
            {err("name")}
          </div>
          <div>
            <label htmlFor="email" className={label}>Email *</label>
            <input type="email" autoComplete="email" placeholder="jane@company.co.ke" {...field("email")} />
            {err("email")}
          </div>
          <div>
            <label htmlFor="phone" className={label}>Phone</label>
            <input type="tel" autoComplete="tel" placeholder="+254 712 345 678" {...field("phone")} />
            {err("phone")}
          </div>
          <div>
            <label htmlFor="company" className={label}>Company</label>
            <input type="text" autoComplete="organization" placeholder="Your company" {...field("company")} />
          </div>
        </div>

        <div>
          <label htmlFor="service" className={label}>Interested in *</label>
          <select {...field("service")}>
            <option value="">Choose one</option>
            {serviceGroups.map((g) => (
              <optgroup key={g.group} label={g.group}>
                {g.options.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </optgroup>
            ))}
          </select>
          {err("service")}
        </div>

        <div>
          <label htmlFor="message" className={label}>Message *</label>
          <textarea rows={5} placeholder="What would you like the system to do for you?" {...field("message")} className={cn(field("message").className, "resize-y")} />
          {err("message")}
        </div>

        {status === "failed" && (
          <div role="alert" className="rounded-sm border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
            We couldn&apos;t send your message just now. Please try again, or email{" "}
            <a href={`mailto:${site.emails[0]}`} className="font-semibold underline">{site.emails[0]}</a> or{" "}
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="font-semibold underline">message us on WhatsApp</a>.
          </div>
        )}

        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 bg-mint-100 px-6 text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-mint-800 transition-colors hover:bg-mint-200 disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              <LuLoaderCircle className="size-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              Send message <LuSend className="size-4" aria-hidden />
            </>
          )}
        </button>
        <p className="text-xs text-muted">
          We use your details only to reply. See our <a href="/privacy-policy" className="underline">privacy policy</a>.
        </p>
      </form>
    </div>
  )
}
