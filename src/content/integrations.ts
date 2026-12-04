import type { IconType } from "react-icons"
import { LuBadgeCheck, LuCable, LuCar, LuCreditCard, LuFingerprint, LuReceipt, LuSmartphone, LuFileCheck } from "react-icons/lu"
import type { Faq, Feature, Related } from "./solutions"

export type Integration = {
  slug: string
  name: string
  icon: IconType
  short: string
  seoTitle: string
  seoDescription: string
  keywords: string[]
  problem: string
  answer: string
  /** Three steps: how the integration works. */
  steps: Feature[]
  benefits: string[]
  audiences: string[]
  faqs: Faq[]
  image: string
  imageAlt: string
  /** Partner logo; when set, the Integrations page row shows it instead of the photo. */
  logo?: string
  screen?: { src: string; alt: string; caption: string }
  related: Related[]
}

export const integrations: Integration[] = [
  {
    slug: "mpesa-integration",
    image: "/images/photos/mobile-money.jpg",
    imageAlt: "A payment being made on a mobile phone",
    name: "M-Pesa",
    icon: LuSmartphone,
    short: "STK Push, Paybill and Till payments posted and matched automatically.",
    seoTitle: "M-Pesa ERPNext Integration in Kenya",
    seoDescription:
      "M-Pesa integration for ERPNext in Kenya: Daraja API, STK Push, Paybill and Till payments recorded and reconciled against invoices automatically.",
    keywords: ["M-Pesa integration Kenya", "M-Pesa ERPNext", "Daraja API integration", "STK Push integration"],
    problem: "M-Pesa payments are checked on a phone and keyed in by hand, so receipts lag and reconciliation takes hours.",
    answer: "We connect your Paybill or Till to ERPNext so each payment creates a receipt and is matched to the right invoice.",
    steps: [
      { title: "Connect", text: "We set up Daraja (or your provider's) API credentials and callbacks in ERPNext." },
      { title: "Record", text: "Each payment creates a receipt and is matched to the invoice or customer." },
      { title: "Reconcile", text: "Unmatched payments are flagged and daily totals tie back to your ledger." },
    ],
    benefits: ["Receipts in seconds", "No manual entry", "Payment prompts (STK Push) from invoices", "Clean daily reconciliation"],
    audiences: ["Retailers and wholesalers", "Schools", "Landlords", "Clinics", "Service businesses"],
    faqs: [
      { q: "Does it support STK Push?", a: "Yes. We configure STK Push and Paybill or Till payments to suit how you collect." },
      { q: "Can we use several Paybill or Till numbers?", a: "Yes. Each number is set up with its own receiving account and rules." },
      { q: "What if a callback fails?", a: "Failed notifications are retried and logged, so no payment is lost." },
    ],
    related: [
      { label: "Accounting", href: "/solutions/accounting-software" },
      { label: "Property management", href: "/solutions/real-estate-property-management" },
      { label: "School management", href: "/solutions/learning-management-system" },
    ],
  },
  {
    slug: "kra-tims-and-etims-integration",
    image: "/images/photos/receipt-printing.jpg",
    imageAlt: "A handheld point-of-sale device printing a receipt",
    name: "KRA eTIMS",
    icon: LuReceipt,
    short: "Invoices sent to KRA eTIMS with QR codes, straight from ERPNext.",
    seoTitle: "KRA eTIMS ERPNext Integration in Kenya",
    seoDescription:
      "KRA eTIMS integration for ERPNext: invoices and receipts submitted automatically with QR codes, with retries and submission reports.",
    keywords: ["KRA eTIMS integration", "eTIMS ERPNext", "TIMS integration Kenya", "eTIMS compliance software"],
    problem: "Entering invoices twice, once in your system and once for KRA, wastes time and invites mistakes.",
    answer: "We connect ERPNext to eTIMS so every invoice is submitted automatically and carries KRA's QR code and fiscal data.",
    steps: [
      { title: "Configure", text: "We set up your eTIMS credentials, item tax codes and invoice templates." },
      { title: "Submit", text: "Each invoice is sent to eTIMS when it is submitted in ERPNext." },
      { title: "Monitor", text: "Submission status and failures are reported, with automatic retries." },
    ],
    benefits: ["One entry per invoice", "QR codes on every invoice", "Nothing lost during KRA downtime", "Submission status at a glance"],
    audiences: ["VAT-registered businesses", "Retailers and distributors", "Manufacturers", "Finance teams"],
    faqs: [
      { q: "Do we need special hardware?", a: "No. The integration is software only." },
      { q: "What if KRA's system is down?", a: "Submissions are queued and retried, so nothing is lost." },
      { q: "Can past invoices be submitted?", a: "We can help with bulk submission of earlier invoices during onboarding." },
    ],
    related: [
      { label: "Accounting", href: "/solutions/accounting-software" },
      { label: "POS system", href: "/solutions/pos-system" },
      { label: "DigiTax", href: "/integrations/digitax-integration-with-erpnext" },
    ],
  },
  {
    slug: "digitax-integration-with-erpnext",
    logo: "/images/companies/digitax.png",
    image: "/images/photos/tax-documents.jpg",
    imageAlt: "Tax documents being checked with a calculator",
    name: "DigiTax",
    icon: LuFileCheck,
    short: "eTIMS submission through DigiTax, from your ERPNext invoices.",
    seoTitle: "DigiTax ERPNext Integration in Kenya",
    seoDescription:
      "Connect ERPNext to DigiTax for eTIMS e-invoicing in Kenya: automatic submission, QR codes and tax reports.",
    keywords: ["DigiTax integration", "DigiTax ERPNext", "eTIMS DigiTax Kenya"],
    problem: "If you already use DigiTax, keying invoices into it by hand defeats the purpose.",
    answer: "We connect ERPNext to DigiTax so invoices flow through for eTIMS submission without any manual step.",
    steps: [
      { title: "Configure", text: "DigiTax credentials, templates and tax mapping set up in ERPNext." },
      { title: "Submit", text: "Invoices flow to DigiTax for eTIMS submission and QR codes." },
      { title: "Report", text: "Tax and submission reports keep your finance team audit-ready." },
    ],
    benefits: ["No double entry", "Tested in sandbox before go-live", "Tax reports in ERPNext"],
    audiences: ["DigiTax users", "VAT-registered businesses", "Accounting firms"],
    faqs: [
      { q: "Do we need a DigiTax account?", a: "Yes. Active DigiTax credentials are needed before we configure the integration." },
      { q: "How long does setup take?", a: "Typically 3–5 business days once credentials are available." },
    ],
    related: [
      { label: "KRA eTIMS", href: "/integrations/kra-tims-and-etims-integration" },
      { label: "Accounting", href: "/solutions/accounting-software" },
    ],
  },
  {
    slug: "gava-connect-integration",
    image: "/images/photos/gava-connect-portal.jpg",
    imageAlt: "The GavaConnect developer portal for government APIs, with a sample API request",
    name: "Gava Connect",
    icon: LuBadgeCheck,
    short: "KRA PIN and tax compliance checks inside ERPNext.",
    seoTitle: "Gava Connect (KRA API) ERPNext Integration in Kenya",
    seoDescription:
      "Use Kenya's Gava Connect APIs from ERPNext to verify KRA PINs and tax compliance certificates for suppliers and customers.",
    keywords: ["Gava Connect integration", "KRA PIN verification API", "TCC check ERPNext"],
    problem: "Checking supplier PINs and tax compliance certificates on the KRA portal one by one is slow and easy to skip.",
    answer: "We connect ERPNext to Gava Connect so PIN and compliance checks run when you create a supplier or customer, and every result is logged.",
    steps: [
      { title: "Register", text: "We set up your Gava Connect developer access and credentials in ERPNext." },
      { title: "Check", text: "PIN and compliance checks run automatically on new suppliers and customers." },
      { title: "Log", text: "Each response is stored with a timestamp for audit." },
    ],
    benefits: ["No manual portal lookups", "Compliance checked at source", "A searchable audit trail"],
    audiences: ["Finance teams", "Procurement", "Businesses with many suppliers", "Government contractors"],
    faqs: [
      { q: "What is Gava Connect?", a: "Kenya's developer platform (developer.go.ke) giving approved access to government APIs, including KRA services." },
    ],
    related: [
      { label: "KRA eTIMS", href: "/integrations/kra-tims-and-etims-integration" },
      { label: "Accounting", href: "/solutions/accounting-software" },
    ],
  },
  {
    slug: "payment-gateway-integration",
    image: "/images/photos/card-terminal.jpg",
    imageAlt: "A shop clerk holding a payment terminal",
    name: "Payment gateways",
    icon: LuCreditCard,
    short: "Card and online payments from Pesapal, Flutterwave, Stripe and PayPal.",
    seoTitle: "Payment Gateway Integration in Kenya",
    seoDescription:
      "Connect Pesapal, Flutterwave, Stripe or PayPal to ERPNext: payments update invoices and orders, refunds create credit notes, payouts reconcile.",
    keywords: ["payment gateway integration Kenya", "Pesapal ERPNext", "Flutterwave ERPNext", "Stripe ERPNext"],
    problem: "Online card payments land in a gateway dashboard and have to be matched to orders by hand.",
    answer: "We connect your gateway to ERPNext so payments update invoices immediately and payouts reconcile to your bank.",
    steps: [
      { title: "Connect", text: "Your gateway's API keys and webhooks set up securely in ERPNext." },
      { title: "Capture", text: "Payments update orders and invoices as they happen; refunds create credit notes." },
      { title: "Settle", text: "Gateway payouts reconciled against your accounts." },
    ],
    benefits: ["Instant invoice updates", "Several gateways side by side", "No card data stored in ERPNext"],
    audiences: ["Online stores", "Subscription services", "Event and ticketing", "Cross-border sellers"],
    faqs: [
      { q: "Which gateways?", a: "Pesapal, Flutterwave, Stripe and PayPal, and others on request." },
      { q: "Is card data stored?", a: "No. Card details stay with the gateway; ERPNext only records the payment." },
    ],
    related: [
      { label: "E-commerce", href: "/solutions/e-commerce-integration" },
      { label: "M-Pesa", href: "/integrations/mpesa-integration" },
    ],
  },
  {
    slug: "biometric-data-integration",
    screen: { src: "/images/screens/hr-attendance.webp", alt: "Frappe HR monthly attendance sheet with present, absent and leave chart", caption: "Frappe HR · Monthly attendance sheet" },
    image: "/images/photos/fingerprint-device.jpg",
    imageAlt: "A wall-mounted fingerprint attendance device",
    name: "Biometric attendance",
    icon: LuFingerprint,
    short: "Fingerprint and face devices feeding attendance and payroll.",
    seoTitle: "Biometric Attendance Integration with ERPNext in Kenya",
    seoDescription:
      "Sync ZKTeco and other biometric attendance devices with ERPNext HR in Kenya: check-ins, shifts and payroll-ready attendance.",
    keywords: ["biometric attendance integration", "ZKTeco ERPNext", "attendance payroll Kenya"],
    problem: "Exporting attendance from the clocking device and retyping it for payroll is slow and error-prone.",
    answer: "We connect your biometric devices to ERPNext so check-ins become attendance, checked against shifts and ready for payroll.",
    steps: [
      { title: "Connect", text: "Devices linked to ERPNext through their SDK or API." },
      { title: "Sync", text: "Check-ins pulled automatically and validated against shifts." },
      { title: "Pay", text: "Verified attendance feeds overtime and payroll." },
    ],
    benefits: ["No attendance retyping", "Shift and overtime rules applied", "Fewer payroll disputes"],
    audiences: ["Factories", "Retailers with shift staff", "Schools", "Hospitals"],
    faqs: [
      { q: "Which devices?", a: "ZKTeco, Anviz and most brands with SDK or API access. We confirm compatibility before scoping." },
      { q: "What if a device goes offline?", a: "Devices store punches locally and sync when the connection returns." },
    ],
    related: [
      { label: "HR & payroll", href: "/solutions/hr-and-payroll-software" },
      { label: "School management", href: "/solutions/learning-management-system" },
    ],
  },
  {
    slug: "ntsa-integration",
    image: "/images/photos/ntsa-vehicle.jpg",
    imageAlt: "A National Transport and Safety Authority vehicle",
    name: "NTSA",
    icon: LuCar,
    short: "Vehicle and driver checks and licence reminders for fleets.",
    seoTitle: "NTSA Integration with ERPNext in Kenya",
    seoDescription:
      "Connect ERPNext fleet records to NTSA services in Kenya for vehicle and driver verification, with reminders for inspections and licences.",
    keywords: ["NTSA integration", "vehicle verification API Kenya", "fleet compliance Kenya"],
    problem: "Expired inspections and licences are found out at a roadblock, not in your office.",
    answer: "We link your fleet records in ERPNext to NTSA services where access allows, and track every expiry date with reminders.",
    steps: [
      { title: "Connect", text: "Secure access to the NTSA services available to you, linked to fleet and HR records." },
      { title: "Verify", text: "Vehicle and driver details checked when they are added or changed." },
      { title: "Remind", text: "Alerts before inspections, licences and insurance expire." },
    ],
    benefits: ["Fewer compliance surprises", "Verified vehicle and driver records", "Renewals planned ahead"],
    audiences: ["Transport and logistics", "Fleet operators", "PSV businesses", "Insurers"],
    faqs: [
      { q: "Is NTSA access available to every business?", a: "Access depends on NTSA's terms for your organisation. We confirm what is possible before scoping." },
    ],
    related: [
      { label: "Fleet & logistics", href: "/solutions/fleet-management" },
      { label: "HR & payroll", href: "/solutions/hr-and-payroll-software" },
    ],
  },
  {
    slug: "custom-software-integrations",
    screen: { src: "/images/screens/framework-form.webp", alt: "Frappe Framework form view for a custom document", caption: "Frappe Framework · Custom form" },
    image: "/images/photos/coding-laptop.jpg",
    imageAlt: "Hands typing code on a laptop",
    name: "Custom integrations",
    icon: LuCable,
    short: "APIs and connectors for any system with an API or export.",
    seoTitle: "Custom Software Integrations in Kenya",
    seoDescription:
      "Custom ERPNext integrations in Kenya: APIs, webhooks, scheduled syncs and data mapping for any system with an API or data export.",
    keywords: ["custom API integration Kenya", "ERPNext API integration", "system integration Kenya"],
    problem: "Your other systems hold data ERPNext needs, so staff copy it across by hand.",
    answer: "We build documented connectors between ERPNext and your other systems, with logging and alerts when something fails.",
    steps: [
      { title: "Map", text: "We map your systems, data and rules to agree a clear scope." },
      { title: "Build", text: "APIs, webhooks or scheduled syncs, documented and tested." },
      { title: "Run", text: "Monitoring and alerts, with support when the other system changes." },
    ],
    benefits: ["Data entered once", "Documented and monitored", "Supported after go-live"],
    audiences: ["Businesses with legacy systems", "Companies moving to ERPNext", "Multi-system operations"],
    faqs: [
      { q: "Can you integrate with any system?", a: "If it has an API, a data export or webhooks, usually yes. We confirm feasibility during scoping." },
      { q: "Do you provide documentation?", a: "Yes. Every integration comes with technical notes and a runbook." },
    ],
    related: [
      { label: "Software development", href: "/services#software" },
      { label: "ERPNext implementation", href: "/solutions/erpnext-implementation" },
    ],
  },
]

export const integrationBySlug = (slug: string) => integrations.find((i) => i.slug === slug)
