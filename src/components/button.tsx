import Link from "next/link"
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu"
import { cn } from "./cn"

type Variant = "primary" | "light" | "outline" | "outline-light" | "text"

const styles: Record<Variant, string> = {
  primary: "bg-mint-100 text-mint-800 hover:bg-mint-200",
  light: "bg-white text-ink hover:bg-mint-100",
  outline: "border border-ink/20 text-ink hover:border-mint-800/40 hover:bg-mint-100 hover:text-mint-800",
  "outline-light": "border border-white/45 text-white hover:border-white hover:bg-white hover:text-ink",
  text: "px-0! min-h-0! text-ink underline decoration-mint/70 underline-offset-[6px] hover:decoration-ink",
}

type Props = {
  href: string
  children: React.ReactNode
  variant?: Variant
  /** A small arrow after the label (default on). */
  arrow?: boolean
  className?: string
  external?: boolean
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href">

/** Letter-spaced button with small radius. Phones, email and other sites open as plain links. */
export function ButtonLink({ href, children, variant = "primary", arrow = true, className, external, ...rest }: Props) {
  const cls = cn(
    "group/btn inline-flex min-h-12 items-center justify-center gap-2.5 px-6 text-[0.76rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300",
    styles[variant],
    className,
  )
  const Icon = /^https?:/.test(href) || external ? LuArrowUpRight : LuArrowRight
  const inner = (
    <>
      <span className="inline-flex items-center gap-2.5 whitespace-nowrap">{children}</span>
      {arrow && <Icon className="size-4 shrink-0 transition-transform duration-300 group-hover/btn:translate-x-0.5" aria-hidden />}
    </>
  )
  const isPlain = external || /^(tel:|mailto:|https?:)/.test(href)
  return isPlain ? (
    <a href={href} className={cls} {...(/^https?:/.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  )
}

/** Small arrow at the corner of linked cards; moves on hover of the parent .group. */
export function ArrowDot({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("grid size-8 shrink-0 place-items-center transition-transform duration-500 group-hover:translate-x-1", className ?? "text-mint-600")}>
      <LuArrowRight className="size-5" />
    </span>
  )
}
