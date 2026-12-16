export type Service = {
  slug: string;
  title: string;
  icon: "code" | "globe" | "plate" | "flow" | "chart" | "crm" | "layers";
  short: string; // one line for cards
  summary: string; // the opening paragraph on its own page
  build: string[]; // what we build
  benefits: { title: string; text: string }[];
  industries: string[]; // industry slugs
  cta: string;
  keywords: string; // local search phrase used in the page description
};

export const services: Service[] = [
  {
    slug: "crm-and-erp",
    title: "CRM and ERP solutions",
    icon: "crm",
    short: "Every lead, customer, order and payment in one place, instead of WhatsApp chats and Excel sheets.",
    summary:
      "A CRM keeps every enquiry, customer and follow-up in one place so nothing is forgotten. An ERP adds the back office: billing, stock, purchases and expenses. We build both around how your business already works, so your team uses it from day one.",
    build: [
      "Leads captured from WhatsApp, calls, your website and walk-ins",
      "Sales pipeline with follow-up reminders for each lead",
      "Quotes, GST invoices and payment tracking",
      "Stock, purchases, suppliers and expense records",
      "Customer history, segments and repeat-order lists",
      "Team logins with permissions for each role",
    ],
    benefits: [
      { title: "No lost enquiries", text: "Every lead has an owner and a next step, so follow-ups happen on time." },
      { title: "One version of the truth", text: "Sales, stock and dues come from the same records, not five spreadsheets." },
      { title: "Owner's view on the phone", text: "See today's sales, pending payments and open leads without asking anyone." },
    ],
    industries: ["restaurants", "healthcare", "real-estate-construction", "import-export", "sme"],
    cta: "Talk to us about a CRM",
    keywords: "CRM software in Mumbai, Thane and Navi Mumbai",
  },
  {
    slug: "business-process-automation",
    title: "Business process automation",
    icon: "flow",
    short: "WhatsApp and email messages, reminders, approvals and reports that send themselves.",
    summary:
      "Most teams lose hours each week to work a computer could do: copying data between sheets, sending the same reminders, matching statements line by line. We automate those steps so your people spend their time on customers instead.",
    build: [
      "WhatsApp and email reminders for payments, renewals and appointments",
      "Approval flows for purchases, discounts and leave",
      "Daily and weekly reports that arrive by email or WhatsApp",
      "Bank, vendor and payment reconciliations in Excel or the browser",
      "Excel and VBA tools that clean and combine data in one click",
      "Connections between the apps you already use",
    ],
    benefits: [
      { title: "Hours back every week", text: "Repetitive steps run on their own, on time, every time." },
      { title: "Fewer mistakes", text: "No more copy-paste errors in amounts, dates or phone numbers." },
      { title: "Work that doesn't stop", text: "Reminders and reports still go out when someone is on leave." },
    ],
    industries: ["sme", "import-export", "healthcare", "real-estate-construction", "restaurants"],
    cta: "Show us a process to automate",
    keywords: "business process automation in Mumbai, Thane and Navi Mumbai",
  },
  {
    slug: "data-analytics-and-bi",
    title: "Data analytics and business intelligence",
    icon: "chart",
    short: "Live dashboards and MIS reports that show sales, expenses and dues without anyone compiling them.",
    summary:
      "If someone spends the evening building tomorrow's report, that report can build itself. We connect your billing, CRM, bank statements and Excel files into dashboards that update on their own, in Power BI or in the browser.",
    build: [
      "Owner dashboards for sales, expenses, margins and dues",
      "MIS reports for managers and accounts teams",
      "Power BI reports and live web dashboards",
      "Data cleanup and a single source for each figure",
      "Alerts when a number crosses a limit you set",
    ],
    benefits: [
      { title: "Decisions on today's numbers", text: "See what happened today, not what someone compiled last week." },
      { title: "No more report crunch", text: "The evening spent building reports goes back to your team." },
      { title: "Figures everyone trusts", text: "Each number has one source, so meetings discuss decisions, not data." },
    ],
    industries: ["sme", "import-export", "restaurants", "healthcare", "real-estate-construction"],
    cta: "Plan a dashboard with us",
    keywords: "data analytics and Power BI dashboards in Mumbai",
  },
  {
    slug: "restaurant-management-systems",
    title: "Restaurant management and automation systems",
    icon: "plate",
    short: "QR ordering, POS billing, kitchen display, inventory with recipe costing and an owner dashboard.",
    summary:
      "Our restaurant system runs the whole floor from phones and tablets you already own: guests order by QR, the kitchen sees tickets on a screen, stock deducts from recipes, and the owner sees the day's sales and estimated profit live.",
    build: [
      "QR menu and ordering, with UPI and cash payment confirmation",
      "POS billing, table management and waiter app",
      "Kitchen display and delivery app",
      "Inventory that deducts stock from recipes",
      "Expense tracking and Zomato and Swiggy reports",
      "Owner dashboard with sales and profit estimates",
    ],
    benefits: [
      { title: "Faster table turns", text: "Orders reach the kitchen the moment the guest places them." },
      { title: "Stock you can trust", text: "Every sale updates stock, so shortages and wastage show up early." },
      { title: "Every role has its own screen", text: "Owner, manager, waiter, kitchen and delivery each log in to what they need." },
    ],
    industries: ["restaurants"],
    cta: "Talk to us about your restaurant",
    keywords: "restaurant POS and QR ordering software in Mumbai",
  },
  {
    slug: "custom-software-development",
    title: "Custom software development",
    icon: "code",
    short: "Booking systems, ordering apps, customer portals and survey apps. If it's a process, we can put it online.",
    summary:
      "When ready-made software doesn't fit the way you work, we build what does. Every system runs in the browser on the phones and computers you already have, with logins for each role and your data stored securely.",
    build: [
      "Booking and appointment systems",
      "Customer and vendor portals",
      "Field and survey apps with live dashboards",
      "Internal tools that replace shared spreadsheets",
      "Integrations with WhatsApp, email, payment and accounting tools",
    ],
    benefits: [
      { title: "Fits your process", text: "The software follows your steps, not the other way round." },
      { title: "Works on any device", text: "No installs: it runs in the browser on Android, iPhone and computers." },
      { title: "Yours to keep", text: "Your data stays yours, and you can export it any time." },
    ],
    industries: ["sme", "healthcare", "real-estate-construction", "import-export", "restaurants"],
    cta: "Describe your idea",
    keywords: "custom software development company in Mumbai",
  },
  {
    slug: "website-design-and-development",
    title: "Website design and development",
    icon: "globe",
    short: "Fast, mobile-first business websites that bring in enquiries, with a form that stores every lead.",
    summary:
      "Your website is often the first thing a customer checks. We build fast, mobile-first sites with clear services, local search set up for your area, and an enquiry form that feeds straight into your CRM or inbox.",
    build: [
      "Business websites and landing pages",
      "Enquiry forms that store leads and alert you instantly",
      "WhatsApp, call and email buttons on every page",
      "Search setup for your city and services",
      "Google Business Profile and analytics setup",
    ],
    benefits: [
      { title: "More enquiries", text: "Clear next steps on every page turn visitors into conversations." },
      { title: "Found locally", text: "Pages are written and tagged for the areas you serve." },
      { title: "Quick on any phone", text: "Built light, so it loads quickly on mobile data." },
    ],
    industries: ["sme", "healthcare", "real-estate-construction", "restaurants", "import-export"],
    cta: "Plan your website",
    keywords: "website design and development in Mumbai, Thane and Navi Mumbai",
  },
  {
    slug: "digital-transformation",
    title: "Digital transformation",
    icon: "layers",
    short: "Move paper, Excel and WhatsApp-based work into simple systems, one process at a time.",
    summary:
      "Going digital doesn't mean replacing everything at once. We map how work moves through your business today, pick the step that costs you most, and move it online first. Then the next one, with your team trained at each step.",
    build: [
      "A map of how work flows today, and where it gets stuck",
      "A step-by-step plan, starting with the biggest time-saver",
      "Data moved from paper and Excel into the new system",
      "Staff training and simple how-to guides",
      "Support on WhatsApp while each change settles in",
    ],
    benefits: [
      { title: "Low risk", text: "Small steps, each one working before the next begins." },
      { title: "Team on board", text: "Training is part of every step, so people actually use the new system." },
      { title: "Clear payback", text: "You start with the process that saves the most time." },
    ],
    industries: ["sme", "healthcare", "import-export", "real-estate-construction", "restaurants"],
    cta: "Start with one process",
    keywords: "digital transformation for small businesses in Mumbai",
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
