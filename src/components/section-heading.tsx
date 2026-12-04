import { cn } from "./cn"

type Props = {
  eyebrow?: string
  title: React.ReactNode
  text?: React.ReactNode
  align?: "left" | "center"
  /** "light" is for dark bands. */
  tone?: "dark" | "light"
  className?: string
  as?: "h1" | "h2"
  /** id for the heading, so a section can point aria-labelledby at it. */
  id?: string
}

/** Small spaced label, a heading, and an optional one-line introduction. */
export function SectionHeading({ eyebrow, title, text, align = "left", tone = "dark", className, as: H = "h2", id }: Props) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className={cn("eyebrow", tone === "light" && "text-mint-soft")}>{eyebrow}</p>}
      <H id={id} className={cn("mt-3 text-[1.75rem] sm:text-[2.1rem] lg:text-[2.4rem]", tone === "light" && "text-white")}>{title}</H>
      {text && (
        <p className={cn("mt-5 text-[1.05rem]", tone === "light" ? "text-white/75" : "text-muted", align === "center" && "mx-auto max-w-2xl")}>{text}</p>
      )}
    </div>
  )
}
