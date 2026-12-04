/** Company facts used across the site. Change contact details here, not in components. */
export const site = {
  name: "NexaGen Solutions",
  legalName: "NexaGen Solutions Limited",
  url: "https://nexagensolutions.com",
  tagline: "Innovate. Integrate. Elevate.",
  description:
    "NexaGen Solutions implements ERPNext, builds custom business software and connects your systems to M-Pesa, KRA eTIMS and more, for businesses in Kenya and East Africa.",
  address: { line1: "Kofisi, Riverside Drive", line2: "Nairobi, Kenya" },
  mapQuery: "Kofisi Riverside Drive, Nairobi",
  phones: [
    { display: "+254 758 269 725", href: "tel:+254758269725" },
    { display: "+254 716 357 560", href: "tel:+254716357560" },
  ],
  emails: ["info@nexagensolutions.com", "support@nexagensolutions.com"],
  hours: ["Mon – Fri: 8:00 am – 6:00 pm", "Sat: 9:00 am – 1:00 pm"],
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_PHONE || "254758269725",
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nexagen-solutions-2518b441a/" },
    { label: "X", href: "https://x.com/nexagensolution" },
  ],
  /** The contact form posts here (NexaGen's own ERP). */
  contactEndpoint:
    "https://erp.nexagensolutions.com/api/method/nexagen_ui.nexagen_ui.api.v1.website.submit_contact_form",
}

export const demoHref = "/contact?intent=demo"

export type NavLink = { label: string; href: string; note?: string }
export type NavGroup = { label: string; href: string; items: NavLink[]; wide?: boolean }

/** Main menu. Solutions items come from the solutions content so the menu and pages never drift. */
export const company: NavLink[] = [
  { label: "About us", href: "/company", note: "Who we are and what we stand for" },
  { label: "Our work", href: "/work", note: "Clients and projects" },
]

export const servicesNav: NavLink[] = [
  { label: "ERP consulting & implementation", href: "/services#erp", note: "ERPNext set up around how you work" },
  { label: "Software development", href: "/services#software", note: "Custom systems built for your process" },
  { label: "Integrations", href: "/integrations", note: "M-Pesa, KRA eTIMS, banks and more" },
  { label: "Website development", href: "/services#web", note: "Fast sites that bring in enquiries" },
  { label: "Automation", href: "/services#automation", note: "Less manual work, fewer errors" },
]

/** Organisations we've worked with. Logos are the clients' own files. */
export const clients = [
  { name: "Quality Care", logo: "/images/companies/quality-care.png", url: "https://quality-care.co.ke" },
  { name: "Highlead Solutions Limited", logo: "/images/companies/highlead-solutions.png" },
  { name: "Shamza Care", logo: "/images/companies/shamza-care.svg" },
  { name: "Mau's Village", logo: "/images/companies/maus-village.png" },
  { name: "Bally Digital Solutions", logo: "/images/companies/bally-digital-solutions.png" },
  { name: "Josephine Righa Advocates", logo: "/images/companies/josephine-righa-advocates.png" },
  { name: "Jaguar Petroleum", logo: "/images/companies/jaguar-petroleum.png" },
  { name: "Crystal Fresh", logo: "/images/companies/crystal-fresh.png" },
  { name: "International Safety Training Centre", logo: "/images/companies/International Safety Training Centre.webp" },
  { name: "Ujuzi Ware", logo: "/images/companies/Ujuzi ware.jpeg" },
]
