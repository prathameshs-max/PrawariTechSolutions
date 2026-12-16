import ContactBand from "@/components/sections/ContactBand";
import FAQ from "@/components/sections/FAQ";
import { JsonLd, breadcrumbJsonLd, pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact us for a free consultation",
  description: "Call, WhatsApp or send an enquiry to Prawari Tech Solutions in Sion Koliwada, Mumbai. Free 15-minute consultation; we reply the same day.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <ContactBand asPage />
      <FAQ />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
    </>
  );
}
