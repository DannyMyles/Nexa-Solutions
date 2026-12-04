import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"
import JsonLd from "@/components/JsonLd"
import { CookieBanner } from "@/components/cookie-banner"
import { consentScript } from "@/lib/consent-script"
import { site } from "@/content/site"

// Montserrat: the typeface of the NexaGen wordmark, for headings, labels, buttons and menus.
const montserrat = localFont({
  src: [
    { path: "../fonts/Montserrat-Regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/Montserrat-Medium.ttf", weight: "500", style: "normal" },
    { path: "../fonts/Montserrat-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "../fonts/Montserrat-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-montserrat",
  display: "swap",
})

// Inter: reading text. Served from this site (no Google Fonts request), latin subset, variable weight.
const inter = localFont({
  src: [{ path: "../fonts/Inter-Variable-latin.woff2", weight: "400 700", style: "normal" }],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "NexaGen Solutions | ERPNext & Business Systems in Kenya",
    template: "%s | NexaGen Solutions",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "ERPNext Kenya",
    "ERPNext implementation Kenya",
    "ERP software Kenya",
    "accounting software Kenya",
    "HR and payroll software Kenya",
    "POS system Kenya",
    "custom software development Kenya",
    "M-Pesa integration",
    "KRA eTIMS integration",
  ],
  authors: [{ name: site.legalName }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: site.legalName,
    locale: "en_KE",
    url: site.url,
    title: "NexaGen Solutions | ERPNext & Business Systems in Kenya",
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
}

export const viewport: Viewport = { themeColor: "#093c3a" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: the head scripts add the "js" class and data-consent-set before React loads.
    <html lang="en-KE" className={`${montserrat.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script dangerouslySetInnerHTML={{ __html: consentScript }} />
      </head>
      <body>
        <a href="#main" className="sr-only z-[60] bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
        <CookieBanner />
        <JsonLd />
      </body>
    </html>
  )
}
