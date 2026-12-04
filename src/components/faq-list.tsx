import { LuPlus } from "react-icons/lu"
import FaqJsonLd from "./FaqJsonLd"
import type { Faq } from "@/content/solutions"

/** Questions as native disclosure elements (keyboard and screen-reader friendly), plus FAQ schema. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <>
      <FaqJsonLd faqs={faqs} />
      <div className="divide-y divide-line border-y border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-semibold text-ink [&::-webkit-details-marker]:hidden">
              {f.q}
              <LuPlus className="size-5 shrink-0 text-mint-600 transition-transform duration-300 group-open:rotate-45" aria-hidden />
            </summary>
            <p className="mt-3 max-w-2xl text-slate">{f.a}</p>
          </details>
        ))}
      </div>
    </>
  )
}
