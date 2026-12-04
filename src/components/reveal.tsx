"use client"

import { useEffect, useRef } from "react"

type Props = React.HTMLAttributes<HTMLElement> & { delay?: number; as?: "div" | "li" | "section" }

/** Fades content up once as it scrolls into view. Content stays visible without JavaScript
 * (see html.js in globals.css) and reduced-motion users get no movement. */
export function Reveal({ delay = 0, as: Tag = "div", style, children, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            el.setAttribute("data-shown", "")
            io.disconnect()
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <Tag
      ref={ref as never}
      data-reveal=""
      style={{ ...style, ["--reveal-delay" as string]: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
