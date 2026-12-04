import type { MetadataRoute } from "next"
import { site } from "@/content/site"
import { solutions } from "@/content/solutions"
import { integrations } from "@/content/integrations"

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${site.url}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  })
  return [
    page("", 1, "weekly"),
    page("/solutions", 0.9),
    page("/services", 0.85),
    page("/integrations", 0.85),
    page("/company", 0.8),
    page("/work", 0.8),
    page("/contact", 0.9),
    ...solutions.map((s) => page(`/solutions/${s.slug}`, 0.9)),
    ...integrations.map((i) => page(`/integrations/${i.slug}`, 0.85)),
    page("/privacy-policy", 0.3, "yearly"),
    page("/terms-and-conditions", 0.3, "yearly"),
    page("/cookie-policy", 0.3, "yearly"),
    page("/sitemap", 0.3, "yearly"),
  ]
}
