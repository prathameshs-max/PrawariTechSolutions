// Work shown on the site. Demos are labelled as demos; nothing here names a client without permission.

export const spiceNFire = {
  label: "Demo system",
  title: "Spice N Fire",
  kind: "Restaurant operating system",
  text: "A complete system for a restaurant: QR ordering, POS billing, kitchen display, waiter and delivery apps, inventory with recipe costing, expenses, Zomato and Swiggy reports, WhatsApp campaigns and an owner dashboard with profit estimates.",
  points: ["Stock deducts automatically from recipes", "Every role has its own login and screen", "Audit trail of who changed what"],
  demo: "https://spice-n-fire.vercel.app/",
  staff: "https://spice-n-fire.vercel.app/staff",
  logins: [
    { role: "Owner", user: "owner", pass: "Owner@123" },
    { role: "Manager", user: "manager", pass: "Manager@123" },
    { role: "Waiter (T1–T5)", user: "waiter", pass: "Waiter@123" },
    { role: "Waiter (T6–T10)", user: "waiter2", pass: "Waiter@123" },
    { role: "Kitchen", user: "kitchen", pass: "Kitchen@123" },
    { role: "Delivery", user: "delivery", pass: "Delivery@123" },
    { role: "Delivery", user: "delivery2", pass: "Delivery@123" },
  ],
  screens: [
    { key: "owner", label: "Owner dashboard", video: "/assets/snf-owner.mp4", poster: "/assets/snf-owner-poster.jpg", alt: "Video tour of the owner dashboard, tables, reports and staff permissions" },
    { key: "kitchen", label: "Kitchen display", image: "/assets/shot-kitchen.jpg", alt: "Kitchen display with orders in new, accepted, preparing and ready columns" },
    { key: "pos", label: "POS and ordering", video: "/assets/snf-ordering.mp4", poster: "/assets/snf-ordering-poster.jpg", alt: "Video of the full ordering flow from POS and QR menu to the kitchen" },
    { key: "money", label: "Inventory and expenses", video: "/assets/snf-money.mp4", poster: "/assets/snf-money-poster.jpg", alt: "Video of inventory, recipe costing, expenses, Zomato and Swiggy reconciliation and profit" },
    { key: "delivery", label: "Delivery", video: "/assets/snf-delivery.mp4", poster: "/assets/snf-delivery-poster.jpg", alt: "Video of a delivery from rider assignment to delivered and cash collected" },
  ] as { key: string; label: string; alt: string; video?: string; poster?: string; image?: string }[],
};

export const annam = {
  label: "Live client",
  title: "Annam Restaurant, Dombivli East",
  text: "Guests scan a QR, order from their phone and pay by UPI or cash. A bill shows as paid only after the manager confirms it, and the manager updates prices and offers from a login-based dashboard.",
  points: ["QR ordering", "UPI and cash confirmation", "Manager dashboard", "Offers and price updates"],
  href: "https://annam-digital-menu.vercel.app/",
  qr: "/assets/qr-annam.svg",
};
