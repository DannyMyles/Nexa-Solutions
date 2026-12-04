import Image from "next/image"
import Link from "next/link"
import BreadcrumbJsonLd from "./BreadcrumbJsonLd"

type Props = {
  eyebrow: string
  title: React.ReactNode
  text?: React.ReactNode
  crumbs?: { label: string; href?: string }[]
  children?: React.ReactNode
  aside?: React.ReactNode
  /** Optional full-bleed photo behind the text. */
  image?: string
  /** CSS object-position for the photo, when its subject isn't near the top (default "center 30%"). */
  imagePosition?: string
}

/** Two-tone heading: plain strings get their closing phrase in brand green ("… in Kenya" or the last word). */
function accent(title: React.ReactNode) {
  if (typeof title !== "string") return title
  const m = title.match(/^(.*?)(\s+in Kenya)$/) ?? title.match(/^(.*)(\s+\S+)$/)
  if (!m) return title
  return (
    <>
      {m[1]} <span className="text-mint">{m[2].trim()}</span>
    </>
  )
}

/** Opening band for inner pages: deep teal from the logo, a soft mint glow, the page title. */
export function PageHero({ eyebrow, title, text, crumbs, children, aside, image, imagePosition = "center 30%" }: Props) {
  return (
    <section className={image ? "relative isolate flex min-h-[40svh] items-end overflow-hidden bg-night pb-12 pt-32 sm:min-h-[46svh] sm:pb-14" : "relative isolate overflow-hidden bg-night pb-14 pt-32 sm:pb-20 sm:pt-36"}>
      {image ? (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 animate-kenburns object-cover" style={{ objectPosition: imagePosition }} />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/40 to-black/25" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-black/55 via-black/20 to-transparent" />
        </>
      ) : (
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_85%_0%,rgb(67_187_146/0.35),transparent),radial-gradient(45%_60%_at_0%_100%,rgb(28_113_74/0.55),transparent)]" />
      )}
      <div className="container-page w-full">
        <div className={aside ? "grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14" : ""}>
          <div className="max-w-3xl">
            {crumbs && crumbs.length > 1 && (
              <>
                <BreadcrumbJsonLd crumbs={crumbs.filter((c) => c.href && c.href !== "/").map((c) => ({ name: c.label, path: c.href! }))} />
                <nav aria-label="Breadcrumb" className="mb-6 animate-rise">
                  <ol className="flex flex-wrap items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white/65">
                    {crumbs.map((c, i) => (
                      <li key={c.label} className="flex items-center gap-2">
                        {i > 0 && <span aria-hidden>/</span>}
                        {c.href && i < crumbs.length - 1 ? <Link href={c.href} className="hover:text-white">{c.label}</Link> : <span aria-current="page" className="text-white/90">{c.label}</span>}
                      </li>
                    ))}
                  </ol>
                </nav>
              </>
            )}
            <p className="eyebrow animate-rise text-mint-soft">{eyebrow}</p>
            <h1 className="mt-4 animate-rise text-[2.1rem] text-white [animation-delay:100ms] sm:text-5xl lg:text-[3.1rem]">{accent(title)}</h1>
            {text && <p className="mt-6 max-w-2xl animate-rise text-lg text-white/80 [animation-delay:200ms]">{text}</p>}
            {children && <div className="mt-9 flex animate-rise flex-col gap-3 [animation-delay:300ms] sm:flex-row sm:flex-wrap">{children}</div>}
          </div>
          {aside && <div className="animate-rise [animation-delay:250ms]">{aside}</div>}
        </div>
      </div>
    </section>
  )
}
