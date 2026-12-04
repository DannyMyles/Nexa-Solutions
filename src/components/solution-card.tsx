import Image from "next/image"
import Link from "next/link"
import { LuArrowRight } from "react-icons/lu"
import type { Solution } from "@/content/solutions"

/** Card for a solution: a photo of the system or work it covers, name, one line. The whole card is the link. */
export function SolutionCard({ s }: { s: Solution }) {
  return (
    <Link
      href={`/solutions/${s.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-sm border border-line bg-white transition-[box-shadow,transform] duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-paper">
        {s.image && (
          <Image src={s.image} alt="" fill sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        )}
        <span className="absolute left-4 top-4 grid size-10 place-items-center rounded-sm bg-white/95 text-mint-800 shadow-soft">
          <s.icon className="size-5" aria-hidden />
        </span>
      </div>
      <div className="flex flex-1 items-start justify-between gap-4 p-6">
        <span>
          <span className="block text-lg font-semibold text-ink">{s.name}</span>
          <span className="mt-1 block text-[0.95rem] text-muted">{s.short}</span>
        </span>
        <LuArrowRight className="mt-1.5 size-5 shrink-0 text-mint-600 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
      </div>
    </Link>
  )
}
