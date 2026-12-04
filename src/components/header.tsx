"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react"
import type { IconType } from "react-icons"
import { LuArrowRight, LuBriefcase, LuBuilding2, LuChevronDown, LuCode, LuGlobe, LuMenu, LuPhone, LuPlug, LuServer, LuWorkflow, LuX } from "react-icons/lu"
import { Logo } from "./logo"
import { SocialLinks } from "./social-links"
import { cn } from "./cn"
import { company, demoHref, servicesNav, site } from "@/content/site"
import { solutions } from "@/content/solutions"

type Menu = "company" | "solutions" | "services" | null

const menuSolutions = solutions.filter((s) => s.inMenu)

const companyIcons: Record<string, IconType> = {
  "/company": LuBuilding2,
  "/work": LuBriefcase,
}

const serviceIcons: Record<string, IconType> = {
  "/services#erp": LuServer,
  "/services#software": LuCode,
  "/integrations": LuPlug,
  "/services#web": LuGlobe,
  "/services#automation": LuWorkflow,
}

export function Header() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [menu, setMenu] = useState<Menu>(null)
  const [section, setSection] = useState<Menu>(null)
  const closeTimer = useRef<number | undefined>(undefined)
  const toggleRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Close everything after navigating (adjusting state during render, as React recommends).
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setMobile(false)
    setMenu(null)
    setSection(null)
  }

  useEffect(() => {
    if (!menu && !mobile) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setMenu(null)
      if (mobile) {
        setMobile(false)
        toggleRef.current?.focus()
      }
    }
    const onPointer = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest?.("[data-menu-root]")) setMenu(null)
    }
    window.addEventListener("keydown", onKey)
    window.addEventListener("pointerdown", onPointer)
    let previous = ""
    if (mobile) {
      previous = document.documentElement.style.overflow
      document.documentElement.style.overflow = "hidden"
    }
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("pointerdown", onPointer)
      if (mobile) document.documentElement.style.overflow = previous
    }
  }, [menu, mobile])

  const open = (m: Menu) => {
    window.clearTimeout(closeTimer.current)
    setMenu(m)
  }
  const closeSoon = () => {
    window.clearTimeout(closeTimer.current)
    closeTimer.current = window.setTimeout(() => setMenu(null), 160)
  }

  // Over the dark photo hero at the top of every page the header is see-through with light text.
  const clear = !scrolled && !mobile

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href + "/"))
  const groupActive = (hrefs: string[]) => hrefs.some((h) => isActive(h.split("#")[0]))

  const navText = (on: boolean) =>
    cn(
      "relative z-10 inline-flex items-center gap-1.5 whitespace-nowrap px-2.5 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 xl:px-4 xl:text-[0.74rem] xl:tracking-[0.18em]",
      clear ? (on ? "text-white" : "text-white/80 hover:text-white") : on ? "text-forest" : "text-slate hover:text-ink",
    )

  // A soft highlight slides behind the item under the pointer (or the open menu), and rests on the current section.
  type NavKey = Exclude<Menu, null> | "contact"
  const navRef = useRef<HTMLElement>(null)
  const itemRefs = useRef<Partial<Record<NavKey, HTMLElement | null>>>({})
  const [hover, setHover] = useState<NavKey | null>(null)
  const [hi, setHi] = useState<{ left: number; width: number } | null>(null)
  const activeKey: NavKey | null = groupActive(company.map((c) => c.href))
    ? "company"
    : pathname.startsWith("/solutions")
      ? "solutions"
      : pathname.startsWith("/services") || pathname.startsWith("/integrations")
        ? "services"
        : pathname === "/contact"
          ? "contact"
          : null
  const target: NavKey | null = menu ?? hover ?? activeKey
  const place = useCallback(() => {
    const el = target ? itemRefs.current[target] : null
    const nav = navRef.current
    if (!el || !nav) return setHi(null)
    const a = el.getBoundingClientRect()
    const b = nav.getBoundingClientRect()
    setHi({ left: a.left - b.left, width: a.width })
  }, [target])
  useLayoutEffect(() => {
    place()
    window.addEventListener("resize", place)
    return () => window.removeEventListener("resize", place)
  }, [place])
  const hoverProps = (k: NavKey) => ({
    onMouseEnter: () => setHover(k),
    onFocus: () => setHover(k),
  })

  const trigger = (id: Exclude<Menu, null>, label: string, active: boolean) => (
    <button
      ref={(el) => {
        itemRefs.current[id] = el
      }}
      type="button"
      aria-expanded={menu === id}
      aria-controls={`menu-${id}`}
      // A mouse click after hovering keeps the menu open; keyboard activation (detail 0) toggles it.
      onClick={(e) => (e.detail === 0 ? setMenu((m) => (m === id ? null : id)) : open(id))}
      className={navText(menu === id || active)}
    >
      {label}
      <LuChevronDown className={cn("size-3.5 transition-transform duration-300", menu === id && "rotate-180")} aria-hidden />
    </button>
  )

  // pt-4 is a hover bridge: the pointer can travel from the trigger to the panel without closing it.
  const shell = "absolute top-full z-50 pt-4"
  const panel = "animate-menu overflow-hidden rounded-sm border border-line border-t-2 border-t-mint bg-white shadow-lift"

  /** One menu row: small icon tile and the page name. */
  const item = (href: string, Icon: IconType, label: string) => (
    <Link key={href} href={href} className="group flex items-center gap-3 rounded-sm px-3 py-2.5 transition-colors hover:bg-mist">
      <span className="grid size-8 shrink-0 place-items-center rounded-sm bg-mint-100 text-mint-800 transition-colors duration-300 group-hover:bg-mint group-hover:text-white">
        <Icon className="size-4" aria-hidden />
      </span>
      <span className="text-sm font-semibold text-ink transition-colors group-hover:text-forest">{label}</span>
    </Link>
  )

  /** "All …" link at the foot of a menu. */
  const footLink = (href: string, label: string) => (
    <Link
      href={href}
      className="group mt-1 flex items-center justify-between border-t border-line px-3 pb-1.5 pt-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-forest hover:text-ink"
    >
      {label} <LuArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
    </Link>
  )

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-500",
        clear ? "bg-transparent" : "bg-white/95 shadow-[0_1px_0_var(--color-line)] backdrop-blur-md",
      )}
    >
      <div className={cn("container-page flex items-center justify-between transition-[height] duration-500", scrolled ? "h-17" : "h-20")}>
        <Logo className="relative z-10" tone={clear ? "light" : "dark"} />

        <nav ref={navRef} aria-label="Main" className="relative hidden items-center gap-1 lg:flex" data-menu-root onMouseLeave={() => setHover(null)} onBlur={() => setHover(null)}>
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute top-1/2 h-10 -translate-y-1/2 rounded-sm transition-[left,width,opacity,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
              clear ? "bg-white/15" : "bg-mint-100",
              hi ? "opacity-100" : "opacity-0",
            )}
            style={hi ? { left: hi.left, width: hi.width } : undefined}
          />
          <div
            className="relative"
            onMouseEnter={() => {
              open("company")
              setHover("company")
            }}
            onFocus={() => setHover("company")}
            onMouseLeave={closeSoon}
          >
            {trigger("company", "Company", groupActive(company.map((c) => c.href)))}
            {menu === "company" && (
              <div id="menu-company" className={cn(shell, "left-1/2 -translate-x-1/2")}>
                <div className={cn(panel, "w-64 p-2")}>{company.map((c) => item(c.href, companyIcons[c.href] ?? LuArrowRight, c.label))}</div>
              </div>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={() => {
              open("solutions")
              setHover("solutions")
            }}
            onFocus={() => setHover("solutions")}
            onMouseLeave={closeSoon}
          >
            {trigger("solutions", "Solutions", pathname.startsWith("/solutions"))}
            {menu === "solutions" && (
              <div id="menu-solutions" className={cn(shell, "left-1/2 -translate-x-1/2")}>
                <div className={cn(panel, "w-[30rem] p-2")}>
                  <div className="grid grid-cols-2 gap-x-1">{menuSolutions.map((s) => item(`/solutions/${s.slug}`, s.icon, s.name))}</div>
                  {footLink("/solutions", "All solutions")}
                </div>
              </div>
            )}
          </div>

          <div
            className="relative"
            onMouseEnter={() => {
              open("services")
              setHover("services")
            }}
            onFocus={() => setHover("services")}
            onMouseLeave={closeSoon}
          >
            {trigger("services", "Services", pathname.startsWith("/services") || pathname.startsWith("/integrations"))}
            {menu === "services" && (
              <div id="menu-services" className={cn(shell, "left-1/2 -translate-x-1/2")}>
                <div className={cn(panel, "w-80 p-2")}>
                  {servicesNav.map((x) => item(x.href, serviceIcons[x.href] ?? LuArrowRight, x.label))}
                  {footLink("/services", "All services")}
                </div>
              </div>
            )}
          </div>

          <Link
            ref={(el) => {
              itemRefs.current.contact = el
            }}
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className={navText(pathname === "/contact")}
            {...hoverProps("contact")}
          >
            Contact
          </Link>

          <Link
            href={demoHref}
            className={cn(
              "ml-3 inline-flex h-11 items-center whitespace-nowrap px-4 text-[0.72rem] font-semibold uppercase tracking-[0.12em] transition-colors xl:ml-5 xl:px-5 xl:text-[0.74rem] xl:tracking-[0.14em]",
              clear ? "bg-white text-ink hover:bg-mint-100" : "bg-mint-100 text-mint-800 hover:bg-mint-200",
            )}
          >
            Book a demo
          </Link>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setMobile((v) => !v)}
          aria-expanded={mobile}
          aria-controls="mobile-menu"
          aria-label={mobile ? "Close menu" : "Open menu"}
          className={cn("relative z-10 -mr-2 grid size-12 place-items-center lg:hidden", clear ? "text-white" : "text-ink")}
        >
          {mobile ? <LuX className="size-6" /> : <LuMenu className="size-6" />}
        </button>
      </div>

      {mobile && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full flex h-[calc(100dvh-4.25rem)] animate-menu border-t border-line flex-col overflow-y-auto bg-white px-5 pb-8 lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col divide-y divide-line">
            {(
              [
                { id: "company", label: "Company", items: company },
                {
                  id: "solutions",
                  label: "Solutions",
                  items: [
                    ...solutions.map((s) => ({
                      label: s.name,
                      href: `/solutions/${s.slug}`,
                    })),
                    { label: "All solutions", href: "/solutions" },
                  ],
                },
                {
                  id: "services",
                  label: "Services",
                  items: [...servicesNav, { label: "All services", href: "/services" }],
                },
              ] as const
            ).map((g) => (
              <div key={g.id}>
                <button
                  type="button"
                  aria-expanded={section === g.id}
                  onClick={() => setSection((s) => (s === g.id ? null : g.id))}
                  className="flex w-full items-center justify-between py-4 text-left text-lg font-semibold text-ink"
                >
                  {g.label}
                  <LuChevronDown className={cn("size-5 text-mint-600 transition-transform duration-300", section === g.id && "rotate-180")} aria-hidden />
                </button>
                {section === g.id && (
                  <ul className="grid gap-0.5 pb-4">
                    {g.items.map((i) => (
                      <li key={i.href}>
                        <Link href={i.href} className="block px-3 py-2 text-[0.95rem] text-slate hover:bg-mint-100/60">
                          {i.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
            <Link href="/contact" className="py-4 text-lg font-semibold text-ink">
              Contact
            </Link>
          </nav>
          <div className="mt-auto space-y-3 pt-8">
            <Link href={demoHref} className="flex min-h-13 items-center justify-center bg-mint-100 text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-mint-800">
              Book a demo
            </Link>
            <a
              href={site.phones[0].href}
              className="flex min-h-13 items-center justify-center gap-2.5 border border-ink/20 text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-ink"
            >
              <LuPhone className="size-4" aria-hidden /> {site.phones[0].display}
            </a>
            <SocialLinks className="justify-center pt-2" />
          </div>
        </div>
      )}
    </header>
  )
}
