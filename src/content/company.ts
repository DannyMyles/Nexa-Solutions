import type { IconType } from "react-icons"
import {
  LuCode,
  LuGlobe,
  LuHeadset,
  LuLayers,
  LuBriefcase,
  LuShieldCheck,
  LuWorkflow,
  LuEye,
  LuTrendingUp,
  LuSearch,
  LuPencilRuler,
  LuSettings2,
  LuRocket,
  LuLifeBuoy,
} from "react-icons/lu"
import type { Related } from "./solutions"

/** Why work with us: six benefits, each one line. */
export const valueProps: { icon: IconType; title: string; text: string }[] = [
  { icon: LuWorkflow, title: "Better processes", text: "We fix the workflow first, then put it in the system." },
  { icon: LuLayers, title: "One integrated system", text: "Finance, stock, sales and HR sharing the same data." },
  { icon: LuSettings2, title: "Less manual work", text: "Approvals, reminders and reconciliations that run themselves." },
  { icon: LuEye, title: "Real-time visibility", text: "Today's numbers, not last month's, on every dashboard." },
  { icon: LuTrendingUp, title: "Built to scale", text: "Add branches, users and modules without starting over." },
  { icon: LuHeadset, title: "Support that stays", text: "A partner after go-live, not just a handover." },
]

/** Professional services, grouped. Anchors match the menu links (/services#erp etc). */
export const serviceGroups: {
  id: string
  icon: IconType
  image: string
  title: string
  text: string
  items: { title: string; text: string }[]
  link?: Related
}[] = [
  {
    id: "erp",
    image: "/images/photos/planning-charts.jpg",
    icon: LuLayers,
    title: "ERP consulting & implementation",
    text: "From the first process review to a stable go-live and beyond.",
    items: [
      { title: "Implementation", text: "Scoping, setup, data migration, training and go-live for ERPNext." },
      { title: "Business process analysis", text: "We map how work is done today, find the bottlenecks and design a cleaner flow." },
      { title: "ERPNext customisation", text: "Custom fields, forms, print formats, reports and apps built on Frappe." },
    ],
    link: { label: "ERPNext implementation", href: "/solutions/erpnext-implementation" },
  },
  {
    id: "software",
    image: "/images/photos/coding-desk.jpg",
    icon: LuCode,
    title: "Software development",
    text: "Custom applications when an off-the-shelf module isn't the right fit.",
    items: [
      { title: "Custom applications and portals", text: "Business applications and staff or customer portals built around your process." },
      { title: "APIs and integrations", text: "APIs and connectors between ERPNext, payments, government services and your other systems." },
    ],
    link: { label: "See integrations", href: "/integrations" },
  },
  {
    id: "automation",
    image: "/images/photos/dashboard-laptop.jpg",
    icon: LuWorkflow,
    title: "Workflow automation",
    text: "Routine steps handled by the system so your team can focus on the work.",
    items: [
      { title: "Approvals and workflows", text: "Multi-level approvals with the right person notified at each step." },
      { title: "Scheduled jobs and alerts", text: "Recurring invoices, reminders by email or SMS, and exception alerts." },
      { title: "Reports and dashboards", text: "The figures each role needs, updated automatically." },
    ],
  },
  {
    id: "web",
    image: "/images/photos/website-laptop.jpg",
    icon: LuGlobe,
    title: "Website development",
    text: "Fast, search-friendly websites that connect to your business systems.",
    items: [
      { title: "Company websites", text: "Designed for clarity, speed and enquiries." },
      { title: "E-commerce development", text: "Online stores with M-Pesa and card payments, linked to your stock." },
      { title: "Maintenance and SEO", text: "Updates, security, performance and search optimisation." },
    ],
  },
]

/** Reasons to choose us (Why NexaGen). */
export const reasons: { icon: IconType; title: string; text: string }[] = [
  { icon: LuSearch, title: "Tailored, not templated", text: "Every system is configured around how your business actually runs." },
  { icon: LuCode, title: "Technical depth", text: "We build on ERPNext and Frappe, and write custom code when it's needed." },
  { icon: LuBriefcase, title: "Business first", text: "We start from your accounts and operations, not from features." },
  { icon: LuShieldCheck, title: "Transparent delivery", text: "Written scope, agreed milestones and no surprises on cost." },
  { icon: LuLifeBuoy, title: "Long-term support", text: "We stay on after go-live to fix, update and improve." },
]

/** What we know about working in Kenya. Stated as capabilities, not certifications. */
export const localStrengths = [
  "M-Pesa payments: STK Push, Paybill and Till",
  "KRA eTIMS invoicing and Gava Connect checks",
  "PAYE, NSSF, SHIF and Housing Levy payroll",
  "Withholding tax and VAT set up correctly",
  "SMS reminders through local providers",
  "Multi-branch and multi-company operations",
]


/** Our implementation process: five steps, each with what the client gets. */
export const process: { icon: IconType; title: string; text: string; activities: string[]; outcome: string; duration: string }[] = [
  {
    icon: LuSearch,
    title: "Discover & audit",
    text: "We learn how your business runs today and where time and money are lost.",
    activities: ["Interviews and process walkthroughs", "Review of current systems and data", "Gaps and priorities"],
    outcome: "A written findings report with recommended scope",
    duration: "1–2 weeks",
  },
  {
    icon: LuPencilRuler,
    title: "Plan & design",
    text: "We agree exactly what will be built, in what order, before configuration starts.",
    activities: ["Modules and integrations", "Data migration plan", "Training and rollout plan"],
    outcome: "An approved solution design and project plan",
    duration: "1–2 weeks",
  },
  {
    icon: LuSettings2,
    title: "Implement & integrate",
    text: "We configure, build integrations and migrate your data, then test with your team.",
    activities: ["Configuration and customisation", "Integrations tested end to end", "Data migration and checks"],
    outcome: "A tested system ready for your users",
    duration: "3–8 weeks",
  },
  {
    icon: LuRocket,
    title: "Train & launch",
    text: "Each team learns its own screens, then we go live together and watch closely.",
    activities: ["Role-based training", "Go-live support on site or remote", "Quick-reference guides"],
    outcome: "A live system and a confident team",
    duration: "About 1 week",
  },
  {
    icon: LuLifeBuoy,
    title: "Support & optimise",
    text: "We stay on to fix issues, apply updates and add improvements as you grow.",
    activities: ["Issue resolution", "Updates and statutory changes", "New reports and automation"],
    outcome: "A support agreement with agreed response times",
    duration: "Ongoing",
  },
]

/** Projects for named clients. Keep descriptions factual: what was built, not invented results. */
export const projects: { client: string; logo: string; sector: string; title: string; text: string; scope: string[]; status?: string; url?: string }[] = [
  {
    client: "Quality Care",
    logo: "/images/companies/quality-care.png",
    sector: "Medical training",
    title: "An accounting-first business system and a new website",
    text: "ERPNext set up around Quality Care's books, with its training operations, payments and staff portal on the same data, plus a public website with a live Training Calendar.",
    scope: ["Chart of accounts and opening books", "Classes, trainees and certificates", "M-Pesa payment prompts", "Staff portal", "Website with online enrolment"],
    url: "https://quality-care.co.ke",
  },
  {
    client: "Highlead Solutions Limited",
    logo: "/images/companies/highlead-solutions.png",
    sector: "Rentals, fleet and hire",
    title: "Rentals, fleet and hire on one system",
    text: "A second company on the same platform, with its own books, for property rentals, vehicle leases and equipment hire.",
    scope: ["Separate company books", "Rent invoicing and SMS reminders", "Vehicle income and owner shares", "Equipment hire logs"],
  },
  {
    client: "Shamza Care",
    logo: "/images/companies/shamza-care.svg",
    sector: "Pharmacy and healthcare",
    title: "A multi-branch pharmacy system",
    text: "Branches and a central warehouse on ERPNext Healthcare, with medicine stock, tills and compliance built in.",
    scope: ["Branches and central warehouse", "Batches, expiry and recalls", "Cash and M-Pesa tills", "eTIMS"],
  },
  {
    client: "Mau's Village",
    logo: "/images/companies/maus-village.png",
    sector: "Point of sale",
    title: "A point-of-sale system",
    text: "We implemented the point-of-sale system Mau's Village uses to record sales at the till.",
    scope: ["Point-of-sale implementation"],
  },
  {
    client: "Bally Digital Solutions",
    logo: "/images/companies/bally-digital-solutions.png",
    sector: "Electronics retail",
    title: "A business system",
    text: "We implemented the business system Bally Digital Solutions runs on.",
    scope: ["System implementation"],
  },
]
