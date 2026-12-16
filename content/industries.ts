export type Industry = {
  slug: string;
  title: string;
  short: string;
  summary: string;
  problems: string[];
  build: string[];
  services: string[]; // service slugs
  demo?: { label: string; href: string };
};

export const industries: Industry[] = [
  {
    slug: "restaurants",
    title: "Restaurants and food businesses",
    short: "QR ordering, billing, kitchen screens, recipe-based stock and an owner dashboard.",
    summary:
      "Restaurants, cafés, cloud kitchens and caterers run on speed. We give every role its own screen, from the guest's QR menu to the owner's live sales, so orders, stock and money stay in step.",
    problems: [
      "Orders written by hand and misheard in a busy kitchen",
      "Stock counted by hand, with wastage found too late",
      "Zomato, Swiggy and dine-in sales tracked in different places",
      "The owner can't see today's sales without calling the manager",
    ],
    build: [
      "QR menu and ordering with UPI and cash confirmation",
      "POS billing, kitchen display, waiter and delivery apps",
      "Inventory that deducts stock from recipes",
      "Owner dashboard with sales, expenses and profit estimates",
    ],
    services: ["restaurant-management-systems", "crm-and-erp", "data-analytics-and-bi"],
    demo: { label: "Try the Spice N Fire demo", href: "https://spice-n-fire.vercel.app/" },
  },
  {
    slug: "healthcare",
    title: "Healthcare and clinics",
    short: "Appointments, reminders, patient records with role-based access, and pharmacy stock with expiry alerts.",
    summary:
      "Clinics, diagnostic centres and pharmacies juggle appointments, records and stock. We build simple systems that keep patient information behind proper logins and take routine reminders off the front desk.",
    problems: [
      "Appointments managed in a register or on WhatsApp",
      "Patients forgetting follow-ups and refills",
      "Medicine stock and expiry dates checked by hand",
      "Reports compiled at month-end from several files",
    ],
    build: [
      "Appointment booking with WhatsApp reminders",
      "Patient records with access by role",
      "Pharmacy stock, purchases and expiry alerts",
      "Daily collection and MIS reports for the owner",
    ],
    services: ["crm-and-erp", "business-process-automation", "custom-software-development"],
  },
  {
    slug: "real-estate-construction",
    title: "Real estate and construction",
    short: "Lead tracking for site visits, booking follow-ups, and project expense and vendor records.",
    summary:
      "Developers, brokers and contractors handle many leads and many vendors at once. We put enquiries, site visits, bookings and project costs into one system, so sales and accounts see the same picture.",
    problems: [
      "Portal and walk-in leads scattered across phones and sheets",
      "Site-visit follow-ups that depend on one person's memory",
      "Payment schedules and dues tracked manually",
      "Project expenses and vendor bills spread across files",
    ],
    build: [
      "Lead CRM with site-visit scheduling and reminders",
      "Booking and payment-schedule tracking",
      "Vendor bills, purchase orders and project expense records",
      "Dashboards for sales pipeline and collections",
    ],
    services: ["crm-and-erp", "business-process-automation", "data-analytics-and-bi"],
  },
  {
    slug: "import-export",
    title: "Import and export",
    short: "Shipment and document tracking, buyer and supplier records, and reconciliations that run in minutes.",
    summary:
      "Trading businesses run on documents, deadlines and reconciliations. We bring shipments, buyers, suppliers and payments into one place, and automate the statement matching that takes your accounts team hours.",
    problems: [
      "Shipment status and documents tracked in email threads",
      "Buyer and supplier details spread across files",
      "Bank and vendor statements matched line by line",
      "Reports rebuilt by hand for every review",
    ],
    build: [
      "Shipment and document tracker with due-date reminders",
      "Buyer and supplier CRM with order history",
      "Automated bank, vendor and payment reconciliations",
      "MIS dashboards for orders, receivables and margins",
    ],
    services: ["business-process-automation", "data-analytics-and-bi", "crm-and-erp"],
  },
  {
    slug: "sme",
    title: "Small and medium businesses",
    short: "Distributors, retailers, agencies, salons, coaching centres: if it runs on Excel and WhatsApp, we can simplify it.",
    summary:
      "Most growing businesses run on Excel and WhatsApp until the day it stops working. We help you move one process at a time into simple software, starting with the one that costs you the most time.",
    problems: [
      "Enquiries copied from WhatsApp into Excel",
      "Customers phoned one by one about pending payments",
      "Reports compiled every evening by hand",
      "No clear view of sales, stock and dues",
    ],
    build: [
      "CRM with follow-up reminders",
      "Billing, stock and payment tracking",
      "Automatic WhatsApp reminders with the invoice attached",
      "A live dashboard the owner checks on their phone",
    ],
    services: ["crm-and-erp", "business-process-automation", "digital-transformation"],
  },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
