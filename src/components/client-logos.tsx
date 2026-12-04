import { existsSync } from "node:fs"
import { join } from "node:path"
import Image from "next/image"
import { clients } from "@/content/site"
import { cn } from "./cn"

/** The organisations we've worked with, as still, centred rows of six logos (a short last row stays centred) (as on the Quality Care
 * site). A client whose logo file hasn't been added yet is left out rather than shown broken. */
export function ClientLogos({ className }: { className?: string }) {
  const shown = clients.filter((c) => existsSync(join(process.cwd(), "public", c.logo)))
  return (
    <ul className={cn("container-page flex flex-wrap items-center justify-center gap-y-10", className)}>
      {shown.map((c) => (
        <li key={c.name} className="flex h-16 w-1/2 items-center justify-center px-4 sm:w-1/3 lg:w-1/6">
          <Image
            src={c.logo}
            alt={c.name}
            title={c.name}
            width={240}
            height={96}
            unoptimized={c.logo.endsWith(".svg")}
            className="h-auto max-h-14 w-auto max-w-full object-contain mix-blend-multiply"
          />
        </li>
      ))}
    </ul>
  )
}
