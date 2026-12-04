import type { IconType } from "react-icons"
import {
  LuBoxes,
  LuBuilding2,
  LuCalculator,
  LuFactory,
  LuGraduationCap,
  LuHandshake,
  LuHospital,
  LuLandmark,
  LuLayers,
  LuScale,
  LuShoppingCart,
  LuStore,
  LuTruck,
  LuUsers,
} from "react-icons/lu"

export type Feature = { title: string; text: string }
export type Faq = { q: string; a: string }
export type Related = { label: string; href: string }

export type Solution = {
  slug: string
  name: string
  icon: IconType
  /** One line for cards and menus. */
  short: string
  /** Search title and description. */
  seoTitle: string
  seoDescription: string
  keywords: string[]
  /** The page opening: the problem in one or two sentences, then what we deliver. */
  problem: string
  answer: string
  capabilities: Feature[]
  benefits: string[]
  audiences: string[]
  faqs: Faq[]
  /** Module diagram; pages without one show the capability list only. */
  image?: string
  imageAlt?: string
  /** A real ERPNext / Frappe screen for this solution. */
  screen?: { src: string; alt: string; caption: string }
  /** Extra product screens shown in a grid under the main one. */
  moreScreens?: { src: string; alt: string; caption: string; plain?: boolean }[]
  related: Related[]
  /** Shown in the main menu. */
  inMenu?: boolean
}

const MPESA = { label: "M-Pesa integration", href: "/integrations/mpesa-integration" }
const ETIMS = { label: "KRA eTIMS integration", href: "/integrations/kra-tims-and-etims-integration" }
const GATEWAY = { label: "Payment gateways", href: "/integrations/payment-gateway-integration" }
const BIOMETRIC = { label: "Biometric attendance", href: "/integrations/biometric-data-integration" }
const NTSA = { label: "NTSA integration", href: "/integrations/ntsa-integration" }

export const solutions: Solution[] = [
  {
    slug: "erpnext-implementation",
    screen: { src: "/images/screens/erpnext-accounting.webp", alt: "ERPNext profit and loss report with income, expense and net profit chart", caption: "ERPNext · Profit and loss report" },
    image: "/images/photos/erp-walkthrough.jpg",
    imageAlt: "Hands pointing at business charts on a laptop during a system walkthrough",
    name: "ERPNext implementation",
    icon: LuLayers,
    short: "One system for finance, stock, sales, HR and operations.",
    seoTitle: "ERPNext Implementation Partner in Kenya",
    seoDescription:
      "ERPNext implementation in Kenya: scoping, setup, data migration, M-Pesa and KRA eTIMS integration, training and support from NexaGen Solutions.",
    keywords: ["ERPNext Kenya", "ERPNext implementation Kenya", "ERPNext partner Kenya", "ERP software Kenya", "Frappe Kenya"],
    problem:
      "Spreadsheets, a separate accounting package and a few disconnected apps mean the same figures are typed in several times, and no one sees the whole business at once.",
    answer:
      "We implement ERPNext as one system for your accounts, stock, sales, purchasing, HR and operations, configured around how you already work and connected to M-Pesa and KRA eTIMS.",
    capabilities: [
      { title: "Scoping and design", text: "We map your processes first and agree the modules, integrations and plan before any setup." },
      { title: "Configuration", text: "Company, chart of accounts, items, workflows, approvals, print formats and user roles." },
      { title: "Data migration", text: "Customers, suppliers, items, opening balances and history moved and checked." },
      { title: "Local integrations", text: "M-Pesa, KRA eTIMS, banks, biometric devices and the other systems you rely on." },
      { title: "Training", text: "Role-based sessions so each team knows its own screens and reports." },
      { title: "Support after go-live", text: "Fixes, updates, new reports and improvements as the business grows." },
    ],
    benefits: ["One source of truth for every department", "Real-time figures instead of month-end surprises", "No per-user licence fees for ERPNext itself", "Room to add modules as you grow"],
    audiences: ["Growing SMEs", "Distributors and retailers", "Manufacturers", "Service businesses", "NGOs and institutions"],
    faqs: [
      { q: "Do we need to buy ERPNext licences?", a: "No. ERPNext is open source, so there are no per-user licence fees. You pay for implementation, hosting and support." },
      { q: "Can we start small?", a: "Yes, and we recommend it. Most clients start with accounts and one operational module, then add more once the core is stable." },
      { q: "How long does it take?", a: "A focused single-module go-live typically takes 4–6 weeks; a full multi-module rollout 8–16 weeks. We confirm the timeline during design." },
    ],
    related: [MPESA, ETIMS, { label: "Accounting software", href: "/solutions/accounting-software" }],
    inMenu: true,
  },
  {
    slug: "accounting-software",
    screen: { src: "/images/screens/erpnext-accounting-workspace.webp", alt: "ERPNext accounting workspace with income and expense chart and shortcuts to ledgers and invoices", caption: "ERPNext · Accounting workspace. Screenshot: Umairsy, CC BY-SA 4.0, via Wikimedia Commons" },
    image: "/images/photos/accounting-calculator.jpg",
    imageAlt: "An accountant working through a financial report with a calculator",
    name: "Accounting",
    icon: LuCalculator,
    short: "Ledgers, invoicing, reconciliation and reports in real time.",
    seoTitle: "Accounting Software in Kenya",
    seoDescription:
      "ERPNext accounting software in Kenya: structured ledgers, M-Pesa and bank reconciliation, VAT, withholding tax and eTIMS, and real-time financial reports.",
    keywords: ["accounting software Kenya", "ERPNext accounting Kenya", "bookkeeping software Kenya", "M-Pesa reconciliation"],
    problem:
      "Month-end takes days because payments, bank statements and invoices live in different places and are matched by hand.",
    answer:
      "We set up ERPNext accounting around your chart of accounts, connect M-Pesa and your banks, and give management reports that are current every day.",
    capabilities: [
      { title: "Chart of accounts", text: "Account groups, cost centres and fiscal years designed for your business." },
      { title: "Invoicing and collections", text: "Invoices, reminders and receivables tracking in one place." },
      { title: "Bank and M-Pesa reconciliation", text: "Statements imported and matched against your transactions." },
      { title: "Financial reports", text: "Profit and loss, balance sheet, cash flow and custom dashboards." },
      { title: "Tax", text: "VAT, withholding tax and eTIMS built into every transaction." },
      { title: "Multi-currency", text: "Foreign currency transactions with exchange gains and losses tracked." },
    ],
    benefits: ["Faster month-end close", "Fewer reconciliation errors", "Audit trail on every entry", "Live cash position"],
    audiences: ["SMEs", "Trading companies", "Service businesses", "Accounting firms", "NGOs"],
    faqs: [
      { q: "Can you migrate from our current accounting system?", a: "Yes. Data migration is scoped and carried out as part of the implementation." },
      { q: "Does it handle multiple currencies?", a: "Yes, with configurable exchange rates and gain/loss tracking." },
      { q: "How long does it take?", a: "Typically 2–4 weeks, depending on the chart of accounts and data volume." },
    ],
    related: [ETIMS, MPESA],
    inMenu: true,
  },
  {
    slug: "hr-and-payroll-software",
    screen: { src: "/images/screens/hr-salary.webp", alt: "Frappe HR salary structure with earnings and deductions", caption: "Frappe HR · Salary structure" },
    moreScreens: [
      { src: "/images/screens/hr-attendance.webp", alt: "Frappe HR monthly attendance sheet with present, absent and leave chart", caption: "Frappe HR · Attendance" },
      { src: "/images/screens/hr-appraisal.webp", alt: "Frappe HR appraisal with goal scores chart and weighted KRAs", caption: "Frappe HR · Appraisals" },
      { src: "/images/screens/hr-requisition.webp", alt: "Frappe HR job requisition list with status and expected compensation", caption: "Frappe HR · Job requisitions" },
      { src: "/images/screens/hr-mobile.webp", alt: "Frappe HR mobile app showing leave requests, an expense claim and an approval prompt", caption: "Frappe HR · Mobile app for staff", plain: true },
    ],
    image: "/images/photos/hr-handshake.jpg",
    imageAlt: "A handshake across a desk with employment paperwork",
    name: "HR & payroll",
    icon: LuUsers,
    short: "Kenyan payroll, leave, attendance and employee records.",
    seoTitle: "HR & Payroll Software in Kenya",
    seoDescription:
      "ERPNext HR and payroll in Kenya: PAYE, NSSF, SHIF and Housing Levy deductions, P9 forms, leave, biometric attendance and employee records.",
    keywords: ["payroll software Kenya", "HR software Kenya", "ERPNext payroll Kenya", "PAYE NSSF SHIF payroll"],
    problem:
      "Payroll run in spreadsheets is slow, error-prone and hard to keep current with changing statutory deductions.",
    answer:
      "We configure ERPNext HR and payroll with Kenyan statutory deductions, leave policies and approvals, and can feed it from your biometric devices.",
    capabilities: [
      { title: "Employee records", text: "Contracts, documents and onboarding checklists in one file per employee." },
      { title: "Payroll", text: "Earnings and deductions including PAYE, NSSF, SHIF and Housing Levy." },
      { title: "Leave and attendance", text: "Leave policies, approval flows and optional biometric attendance." },
      { title: "Statutory reports", text: "P9 forms and the payroll reports your filings need." },
      { title: "Appraisals", text: "Goals, reviews and appraisal cycles." },
      { title: "HR analytics", text: "Headcount, payroll cost, leave and turnover reports." },
    ],
    benefits: ["Payroll in hours, not days", "Accurate statutory deductions", "Self-service leave requests", "Payslips and reports on demand"],
    audiences: ["SMEs with 10–500 staff", "Manufacturers", "Retail chains", "Schools", "NGOs"],
    faqs: [
      { q: "Are Kenyan statutory deductions included?", a: "Yes. PAYE, NSSF, SHIF and Housing Levy are configured and calculated automatically, and updated when the rules change." },
      { q: "Can we run several payroll groups?", a: "Yes. Pay frequencies, components and employee groups are all configurable." },
      { q: "Does it produce P9 forms?", a: "Yes. P9 and other payroll reports are set up as part of the implementation." },
    ],
    related: [BIOMETRIC, MPESA],
    inMenu: true,
  },
  {
    slug: "inventory-and-warehouse-management",
    screen: { src: "/images/screens/erpnext-stock-summary.webp", alt: "ERPNext stock summary listing items by warehouse with quantities", caption: "ERPNext · Stock summary" },
    image: "/images/photos/inventory-labelling.jpg",
    imageAlt: "Hands applying a barcode label to a stock box",
    name: "Inventory",
    icon: LuBoxes,
    short: "Accurate stock across stores, warehouses and branches.",
    seoTitle: "Inventory & Warehouse Management Software in Kenya",
    seoDescription:
      "ERPNext inventory and warehouse management in Kenya: real-time stock, barcodes, batches and expiry, multi-warehouse transfers and reorder alerts.",
    keywords: ["inventory software Kenya", "warehouse management Kenya", "stock control software Kenya"],
    problem:
      "When stock figures can't be trusted, you over-order some items, run out of others and lose money in write-offs.",
    answer:
      "We set up ERPNext stock control across all your locations, so every purchase, sale and transfer updates stock and accounts at once.",
    capabilities: [
      { title: "Item master", text: "Variants, units of measure, reorder levels and valuation methods." },
      { title: "Multiple warehouses", text: "Stores, branches and bins with transfer workflows." },
      { title: "Receipts and deliveries", text: "Goods received and delivery notes linked to orders." },
      { title: "Batches and expiry", text: "Batch, serial number and expiry tracking for full traceability." },
      { title: "Stock counts", text: "Physical counts, variances and adjustments with an audit trail." },
      { title: "Reorder alerts", text: "Reorder points, stock ageing and demand reports." },
    ],
    benefits: ["Stock you can trust", "Fewer stock-outs and less overstock", "Traceability by batch", "Stock and accounts always agree"],
    audiences: ["Distributors and wholesalers", "Retailers", "Manufacturers", "Pharmacies", "E-commerce fulfilment"],
    faqs: [
      { q: "Does it support several warehouses?", a: "Yes, with transfers and valuation between them." },
      { q: "Can we track batches and expiry dates?", a: "Yes. Batch, serial number and expiry tracking are built in." },
      { q: "Does the POS update stock?", a: "Yes. Every POS sale updates stock immediately." },
    ],
    related: [{ label: "POS system", href: "/solutions/pos-system" }, MPESA],
    inMenu: true,
  },
  {
    slug: "pos-system",
    image: "/images/photos/pos-cashier.jpg",
    imageAlt: "A cashier handing over an order beside a touchscreen point-of-sale terminal",
    name: "Point of sale (POS)",
    icon: LuStore,
    short: "Fast checkout with M-Pesa, cash, card and eTIMS receipts.",
    seoTitle: "POS System in Kenya",
    seoDescription:
      "ERPNext POS for Kenyan businesses: M-Pesa, cash and card payments, eTIMS receipts, real-time stock and multi-branch reporting.",
    keywords: ["POS system Kenya", "point of sale Kenya", "ERPNext POS", "M-Pesa POS"],
    problem:
      "A stand-alone till doesn't talk to your stock or your books, so end-of-day reconciliation and stock counts are done by hand.",
    answer:
      "We deploy ERPNext POS connected to stock and accounts, taking M-Pesa, cash and card, and issuing eTIMS receipts on every sale.",
    capabilities: [
      { title: "Fast checkout", text: "Touch-friendly screen with cash, M-Pesa, card and split payments." },
      { title: "Pricing", text: "Price lists, discounts and customer-specific pricing." },
      { title: "Live stock", text: "Every sale updates stock straight away." },
      { title: "eTIMS receipts", text: "Receipts and invoices with the fields KRA requires." },
      { title: "Shifts and cash", text: "Opening and closing balances and end-of-day reconciliation." },
      { title: "Sales reports", text: "Daily sales, best sellers and margins by branch." },
    ],
    benefits: ["Shorter queues", "Cash-ups that balance", "Stock updated per sale", "Branch performance at a glance"],
    audiences: ["Shops and supermarkets", "Restaurants and cafés", "Pharmacies", "Fuel stations", "Service counters"],
    faqs: [
      { q: "Does it work offline?", a: "Yes. ERPNext POS queues sales while offline and syncs when the connection returns." },
      { q: "Can we run several tills?", a: "Yes. Each till has its own cashier session, float and daily close." },
      { q: "Are receipts eTIMS-ready?", a: "Yes, when connected to eTIMS receipts carry the KRA-required fields and QR code." },
    ],
    related: [MPESA, ETIMS],
    inMenu: true,
  },
  {
    slug: "crm-software",
    screen: { src: "/images/screens/crm-leads.webp", alt: "Frappe CRM leads list with status, owner and contact details", caption: "Frappe CRM · Leads" },
    moreScreens: [
      { src: "/images/screens/crm-lead.webp", alt: "Frappe CRM lead page with activity timeline, email and contact details", caption: "Frappe CRM · Lead activity" },
      { src: "/images/screens/crm-calls.webp", alt: "Frappe CRM call log with call details, duration and notes", caption: "Frappe CRM · Call log" },
    ],
    image: "/images/photos/crm-phone-laptop.jpg",
    imageAlt: "Hands working on a phone and laptop together",
    name: "CRM",
    icon: LuHandshake,
    short: "Leads, pipeline, quotes and follow-ups in one place.",
    seoTitle: "CRM Software in Kenya",
    seoDescription:
      "ERPNext CRM in Kenya: capture leads, manage your sales pipeline, send quotes and track follow-ups, connected to invoicing.",
    keywords: ["CRM software Kenya", "ERPNext CRM", "sales pipeline software Kenya"],
    problem:
      "Leads sit in inboxes and phones, follow-ups are forgotten and no one can say what's in the pipeline this month.",
    answer:
      "We set up ERPNext CRM so every lead, conversation and quote is tracked, and won deals flow straight into orders and invoices.",
    capabilities: [
      { title: "Lead capture", text: "Leads from web forms and email, assigned to the right person." },
      { title: "Pipeline", text: "Deal stages, probabilities and forecasts." },
      { title: "Quotes and orders", text: "Turn an opportunity into a quote and an order in a few clicks." },
      { title: "Customer history", text: "Emails, calls, documents and activity on one record." },
      { title: "Follow-ups", text: "Reminders and tasks so no lead goes cold." },
      { title: "Sales reports", text: "Conversion, pipeline value and performance by rep." },
    ],
    benefits: ["No lost leads", "A pipeline you can forecast from", "Quotes to invoices without retyping", "Clear team accountability"],
    audiences: ["Sales teams", "B2B service firms", "Consultancies", "Financial services", "Distributors"],
    faqs: [
      { q: "Does it link to our email?", a: "Yes. Email can be connected so conversations are logged against leads and customers." },
      { q: "Can we change pipeline stages?", a: "Yes. Stages, required fields and follow-up rules are configurable." },
      { q: "Does it connect to accounting?", a: "Yes. Quotes and orders flow into invoicing without re-entry." },
    ],
    related: [MPESA, GATEWAY],
    inMenu: true,
  },
  {
    slug: "fleet-management",
    image: "/images/photos/truck.jpg",
    imageAlt: "A truck on the open road",
    name: "Fleet & logistics",
    icon: LuTruck,
    short: "Vehicles, trips, fuel, maintenance and costs per vehicle.",
    seoTitle: "Fleet & Logistics Management Software in Kenya",
    seoDescription:
      "Fleet and logistics management on ERPNext in Kenya: vehicles, trips, fuel, maintenance, licence reminders and cost and income per vehicle.",
    keywords: ["fleet management software Kenya", "logistics software Kenya", "vehicle tracking ERP Kenya"],
    problem:
      "Fuel, repairs, insurance and trip income are recorded in different places, so you can't tell which vehicles make money.",
    answer:
      "We track every vehicle in ERPNext, from trips and fuel to repairs and licences, and post costs and income to your accounts by vehicle.",
    capabilities: [
      { title: "Vehicle register", text: "Each vehicle with its documents, insurance and licence dates." },
      { title: "Trips and jobs", text: "Trips, hire jobs and deliveries with rates and income." },
      { title: "Fuel and repairs", text: "Fuel, servicing and repair costs recorded per vehicle." },
      { title: "Reminders", text: "Alerts before insurance, inspection and licence expiry." },
      { title: "Profit per vehicle", text: "Income, costs and margin by vehicle and period." },
      { title: "Driver records", text: "Drivers, assignments and licence details." },
    ],
    benefits: ["Know which vehicles pay", "Fewer missed renewals", "Costs captured at source", "Fleet figures in your books"],
    audiences: ["Transport companies", "Vehicle hire businesses", "Distributors with delivery fleets", "Equipment and tractor hire"],
    faqs: [
      { q: "Can it handle hired-out vehicles and equipment?", a: "Yes. Hire jobs are billed and their income is posted against the vehicle or machine." },
      { q: "Can we check NTSA records?", a: "Where access is available, vehicle and driver details can be verified through our NTSA integration." },
    ],
    related: [NTSA, MPESA, { label: "Accounting software", href: "/solutions/accounting-software" }],
  },
  {
    slug: "real-estate-property-management",
    image: "/images/photos/nairobi-property.jpg",
    imageAlt: "Apartment and office blocks in Nairobi",
    name: "Property management",
    icon: LuBuilding2,
    short: "Units, tenants, leases, rent invoicing and M-Pesa collection.",
    seoTitle: "Property Management Software in Kenya",
    seoDescription:
      "Property management on ERPNext in Kenya: units, tenants and leases, automatic rent invoices and reminders, M-Pesa rent collection and maintenance.",
    keywords: ["property management software Kenya", "rent collection software Kenya", "real estate software Kenya"],
    problem:
      "Chasing rent, tracking who has paid and remembering lease renewals takes hours every month.",
    answer:
      "We set up properties, units and leases in ERPNext, raise rent invoices automatically, send reminders and match M-Pesa payments to tenants.",
    capabilities: [
      { title: "Properties and units", text: "Every property and unit with its status and history." },
      { title: "Tenants and leases", text: "Lease terms, deposits, renewals and expiry alerts." },
      { title: "Rent invoicing", text: "Invoices raised on schedule, with SMS or email reminders." },
      { title: "M-Pesa collection", text: "Payments matched to the right tenant automatically." },
      { title: "Maintenance", text: "Repair requests and costs per unit." },
      { title: "Reports", text: "Rent roll, arrears, occupancy and income per property." },
    ],
    benefits: ["Rent collected on time", "Arrears visible at a glance", "Less manual matching", "Owner reports in minutes"],
    audiences: ["Landlords", "Property managers", "Developers", "Commercial and mixed-use portfolios"],
    faqs: [
      { q: "Residential and commercial leases?", a: "Both. Lease types, billing cycles and deposits are set per unit." },
      { q: "Are rent invoices automatic?", a: "Yes. Invoices are raised on schedule and overdue reminders are sent automatically." },
      { q: "Does it work with M-Pesa?", a: "Yes. M-Pesa payments are matched to the tenant's invoice." },
    ],
    related: [MPESA, ETIMS],
  },
  {
    slug: "hospital-management-system",
    image: "/images/photos/clinic-stethoscope-tablet.jpg",
    imageAlt: "A clinician's hands with a stethoscope and a tablet of patient notes",
    name: "Hospital & pharmacy",
    icon: LuHospital,
    short: "Patients, billing, insurance, pharmacy and lab.",
    seoTitle: "Hospital Management System in Kenya",
    seoDescription:
      "Hospital and clinic management on ERPNext in Kenya: patient records, appointments, billing and insurance claims, pharmacy stock and lab.",
    keywords: ["hospital management system Kenya", "clinic software Kenya", "pharmacy software Kenya"],
    problem:
      "Patient files, bills, pharmacy stock and insurance claims spread across systems slow down care and leak revenue.",
    answer:
      "We implement ERPNext Healthcare so registration, billing, pharmacy, lab and accounts run on one system with strict access controls.",
    capabilities: [
      { title: "Patient records", text: "Registration, visit history and documents across departments." },
      { title: "Appointments", text: "Scheduling with reminders across practitioners and departments." },
      { title: "Billing and claims", text: "Itemised bills for cash, insurance and SHA patients." },
      { title: "Pharmacy", text: "Dispensing linked to prescriptions, with batch and expiry stock control." },
      { title: "Laboratory", text: "Test requests, results and billing." },
      { title: "Access and audit", text: "Role-based access and a full audit trail." },
    ],
    benefits: ["Every service billed", "Pharmacy stock under control", "Faster claims", "Confidential patient data"],
    audiences: ["Hospitals and clinics", "Pharmacy chains", "Diagnostic centres", "Nursing homes"],
    faqs: [
      { q: "Can several departments use it at once?", a: "Yes. Role-based access means each department sees only what it needs." },
      { q: "Is pharmacy included?", a: "Yes. Dispensing, batches, expiry and reorder levels are part of the setup." },
      { q: "How is patient data protected?", a: "With role-based permissions and an audit trail of every change." },
    ],
    related: [MPESA, ETIMS, GATEWAY],
  },
  {
    slug: "learning-management-system",
    image: "/images/photos/pupil-writing.jpg",
    imageAlt: "A pupil writing in an exercise book",
    name: "School management",
    icon: LuGraduationCap,
    short: "Admissions, fees, timetables, results and staff payroll.",
    seoTitle: "School Management System in Kenya",
    seoDescription:
      "School and college management on ERPNext in Kenya: admissions, student records, fee billing with M-Pesa, timetables, results and staff payroll.",
    keywords: ["school management system Kenya", "school fees software Kenya", "college management software Kenya"],
    problem:
      "Fee balances, student records and timetables kept in separate files make every term start harder than it should be.",
    answer:
      "We run admissions, fees, academics and staff payroll for your institution on one ERPNext system, with M-Pesa fee payments.",
    capabilities: [
      { title: "Admissions and records", text: "Enrolment, student profiles and guardian contacts." },
      { title: "Fees", text: "Fee structures per term and programme, M-Pesa payments and balances." },
      { title: "Academics", text: "Courses, classes, grading and report cards." },
      { title: "Timetables and attendance", text: "Timetables, teacher allocation and attendance." },
      { title: "Staff HR and payroll", text: "Staff records and payroll on the same system." },
      { title: "Reports", text: "Enrolment, collections and performance dashboards." },
    ],
    benefits: ["Fee balances always current", "Statements sent automatically", "Less admin each term", "One record per student"],
    audiences: ["Primary and secondary schools", "Colleges and TVETs", "Training institutions", "Education groups"],
    faqs: [
      { q: "Can it handle bursaries and discounts?", a: "Yes. Discounts and scholarships are set per student or group." },
      { q: "Can parents get fee statements by email?", a: "Yes. Statements and reminders can be sent on a schedule." },
      { q: "Is staff payroll included?", a: "Yes. HR and payroll run on the same system." },
    ],
    related: [MPESA, BIOMETRIC, { label: "HR & payroll", href: "/solutions/hr-and-payroll-software" }],
  },
  {
    slug: "manufacturing-and-production-planning",
    screen: { src: "/images/screens/erpnext-job-cards.webp", alt: "ERPNext job card calendar showing production jobs by day", caption: "ERPNext · Job card calendar" },
    image: "/images/photos/factory.jpg",
    imageAlt: "Machine operators on a factory floor",
    name: "Manufacturing",
    icon: LuFactory,
    short: "BOMs, work orders, quality checks and production costs.",
    seoTitle: "Manufacturing & Production Planning Software in Kenya",
    seoDescription:
      "ERPNext manufacturing in Kenya: bills of materials, production planning, work orders, quality inspection, subcontracting and costing.",
    keywords: ["manufacturing software Kenya", "production planning software Kenya", "ERPNext manufacturing"],
    problem:
      "Without accurate BOMs and work orders, you can't see true production cost or plan materials ahead of orders.",
    answer:
      "We configure ERPNext manufacturing from bill of materials to finished goods, linked to stock, purchasing and accounts.",
    capabilities: [
      { title: "Bills of materials", text: "Multi-level BOMs with materials, operations and costs." },
      { title: "Production planning", text: "Material and capacity planning from sales orders." },
      { title: "Work orders", text: "Release and track work orders through each stage." },
      { title: "Quality checks", text: "In-process and final inspections with pass/fail records." },
      { title: "Subcontracting", text: "Materials sent out and finished goods received back." },
      { title: "Costing", text: "Planned versus actual material use and cost variances." },
    ],
    benefits: ["True cost per product", "Materials ready before production", "Less waste", "Traceability from material to product"],
    audiences: ["Light manufacturers", "Food and beverage producers", "Assemblers", "Fabricators"],
    faqs: [
      { q: "Multi-level BOMs?", a: "Yes, with sub-assemblies and version control." },
      { q: "Can we plan against sales orders?", a: "Yes. Demand from sales orders drives production and material planning." },
    ],
    related: [{ label: "Inventory", href: "/solutions/inventory-and-warehouse-management" }, { label: "Accounting", href: "/solutions/accounting-software" }],
  },
  {
    slug: "microfinance-core-banking-software",
    image: "/images/photos/kenyan-shillings.jpg",
    imageAlt: "Hands exchanging Kenyan shilling notes",
    name: "Microfinance & SACCOs",
    icon: LuLandmark,
    short: "Loans, repayments, collections and portfolio reports.",
    seoTitle: "Microfinance & SACCO Software in Kenya",
    seoDescription:
      "Loan management on ERPNext for microfinance institutions, SACCOs and chamas in Kenya: applications, approvals, schedules, M-Pesa repayments and arrears.",
    keywords: ["microfinance software Kenya", "SACCO software Kenya", "loan management software Kenya"],
    problem:
      "Tracking loans, repayments and arrears in spreadsheets hides risk until it is too late.",
    answer:
      "We set up the full loan lifecycle on ERPNext, from application to final repayment, with M-Pesa collections and portfolio reports.",
    capabilities: [
      { title: "Applications and approval", text: "Appraisal, guarantors and multi-level approvals." },
      { title: "Repayment schedules", text: "Flat or reducing-balance schedules generated automatically." },
      { title: "Collections", text: "M-Pesa repayments, reminders and arrears tracking." },
      { title: "Members", text: "Member and group profiles with full loan history." },
      { title: "Interest and fees", text: "Configurable interest methods, fees and accruals." },
      { title: "Portfolio reports", text: "Portfolio at risk, ageing and management reports." },
    ],
    benefits: ["Arrears caught early", "Repayments matched automatically", "Clear portfolio quality", "Audit trail on every loan"],
    audiences: ["Microfinance institutions", "SACCOs", "Credit unions", "Chamas and cooperatives"],
    faqs: [
      { q: "Does it support group lending?", a: "Yes. Group loans with shared schedules can be configured." },
      { q: "Can borrowers see their statements?", a: "A self-service portal can be enabled for borrowers." },
    ],
    related: [MPESA, GATEWAY],
  },
  {
    slug: "legal-practice-management",
    image: "/images/photos/gavel-scales.jpg",
    imageAlt: "A gavel and scales of justice on a desk",
    name: "Legal practice",
    icon: LuScale,
    short: "Matters, time, fee notes and client accounts.",
    seoTitle: "Legal Practice Management Software in Kenya",
    seoDescription:
      "Legal practice management on ERPNext in Kenya: matters, time recording, fee notes, documents and separate client and office accounts.",
    keywords: ["legal practice management software Kenya", "law firm software Kenya"],
    problem:
      "Billable hours go unrecorded and matter files are scattered, so fee notes are late and incomplete.",
    answer:
      "We set up matters, time recording, billing and client accounts on ERPNext so every hour worked is billed.",
    capabilities: [
      { title: "Matters", text: "Matter files with status, deadlines and court dates." },
      { title: "Time and billing", text: "Time recorded per matter and turned into fee notes." },
      { title: "Documents", text: "Documents and correspondence linked to each matter." },
      { title: "Client intake", text: "Intake workflows and conflict checks." },
      { title: "Client accounts", text: "Client and office ledgers kept strictly separate." },
      { title: "Practice reports", text: "Utilisation, revenue per fee earner and collections." },
    ],
    benefits: ["More hours billed", "Faster fee notes", "Organised matter files", "Clear client account balances"],
    audiences: ["Law firms", "In-house legal teams", "Conveyancers"],
    faqs: [
      { q: "Can each advocate track their own time?", a: "Yes. Timesheets and billing reports are kept per fee earner." },
      { q: "Are client funds kept separate?", a: "Yes. Client and office accounts are configured as separate ledgers." },
    ],
    related: [{ label: "Accounting", href: "/solutions/accounting-software" }, ETIMS],
  },
  {
    slug: "e-commerce-integration",
    image: "/images/photos/packing-orders.jpg",
    imageAlt: "Packing an online order with a laptop and shipping label",
    name: "E-commerce",
    icon: LuShoppingCart,
    short: "Online store orders, stock and payments synced with ERPNext.",
    seoTitle: "E-commerce Integration in Kenya",
    seoDescription:
      "Connect Shopify, WooCommerce or a custom online store to ERPNext in Kenya: orders, stock, payments and eTIMS invoices synced automatically.",
    keywords: ["e-commerce integration Kenya", "WooCommerce ERPNext", "Shopify ERPNext Kenya"],
    problem:
      "Orders from the online store are retyped into the back office, and the site shows stock you don't have.",
    answer:
      "We connect your store to ERPNext so orders, stock levels, payments and invoices update automatically in both directions.",
    capabilities: [
      { title: "Order sync", text: "Online orders flow into ERPNext for fulfilment and invoicing." },
      { title: "Stock sync", text: "Stock levels pushed to the store as they change." },
      { title: "Payments and invoices", text: "Payments reconciled and eTIMS invoices raised." },
      { title: "Returns", text: "Returns, credit notes and stock adjustments." },
      { title: "Customers", text: "Customer details and order history kept in step." },
      { title: "Channel reports", text: "Online sales, top products and margins." },
    ],
    benefits: ["No retyping orders", "Accurate stock online", "Faster fulfilment", "One view of all channels"],
    audiences: ["Online retailers", "Multi-channel sellers", "Wholesalers with online ordering"],
    faqs: [
      { q: "Which platforms?", a: "Shopify, WooCommerce and custom storefronts with an API." },
      { q: "What if an order fails to sync?", a: "Failures go to a retry queue and your team is notified." },
    ],
    related: [GATEWAY, MPESA, ETIMS],
  },
]

export const solutionBySlug = (slug: string) => solutions.find((s) => s.slug === slug)
