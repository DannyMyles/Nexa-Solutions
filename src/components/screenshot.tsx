import Image from "next/image"
import { cn } from "./cn"

/** A real product screen in a light browser frame, with a short caption naming the screen. */
/** plain drops the browser bar, for images that already show a device (like a phone). */
export function Screenshot({ src, alt, caption, className, plain }: { src: string; alt: string; caption?: string; className?: string; plain?: boolean }) {
  return (
    <figure className={cn("overflow-hidden rounded-lg border border-line bg-white shadow-lift", className)}>
      {!plain && <div aria-hidden className="flex items-center gap-1.5 border-b border-line bg-mist px-4 py-2.5">
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
        <span className="size-2.5 rounded-full bg-line" />
      </div>}
      <Image src={src} alt={alt} width={2000} height={1215} sizes="(min-width: 1024px) 60vw, 100vw" className="h-auto w-full" />
      {caption && <figcaption className="border-t border-line px-4 py-2.5 text-xs text-muted">{caption}</figcaption>}
    </figure>
  )
}
