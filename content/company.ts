// Every fact about the company lives here. Change a number or address once and it updates across the whole site.

export const company = {
  name: "Prawari Tech Solutions",
  shortName: "Prawari Tech",
  tagline: "Automate. Simplify. Grow.",
  url: "https://www.prawaritechsolutions.com",
  email: "hello@prawaritechsolutions.com",
  address: {
    line1: "T43/007, Sai Shraddha Bldg, Pratiksha Nagar Depot",
    line2: "Sion Koliwada",
    city: "Mumbai",
    postalCode: "400022",
    region: "Maharashtra",
    country: "IN",
  },
  hours: "Open every day, 10 am to 10 pm",
  hoursSchema: "Mo-Su 10:00-22:00",
  areas: ["Mumbai", "Thane", "Navi Mumbai"],
  serviceNote: "Based in Mumbai. We work in person across Mumbai, Thane and Navi Mumbai, and online across India.",
  registrations: {
    msme: "UDYAM-MH-19-0483671",
    shopAct: "891174120",
  },
  people: [
    {
      name: "Prathamesh Samal",
      role: "Founder",
      phone: "+918082768571",
      phoneDisplay: "+91 80827 68571",
      whatsappText: "Hi Prathamesh, I'd like to talk to Prawari Tech.",
    },
    {
      name: "Umeshwari Samal",
      role: "Co-Founder",
      phone: "+918433524661",
      phoneDisplay: "+91 84335 24661",
      whatsappText: "Hi Umeshwari, I'd like to talk to Prawari Tech.",
    },
  ],
  // Social profiles shown in the footer and listed for search engines.
  social: [{ label: "LinkedIn", href: "https://www.linkedin.com/in/prawari-tech-solutions-710515453/" }] as { label: string; href: string }[],
} as const;

export const primaryWhatsApp = company.people[0].phone;

export function waLink(text: string, phone: string = primaryWhatsApp) {
  return `https://wa.me/${phone.replace("+", "")}?text=${encodeURIComponent(text)}`;
}

export const consultationWa = waLink("Hi Prawari Tech, I'd like a free consultation.");
