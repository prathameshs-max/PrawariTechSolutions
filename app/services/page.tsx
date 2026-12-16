import PageHero from "@/components/sections/PageHero";
import ServiceGrid from "@/components/sections/ServiceGrid";
import ProcessSteps from "@/components/sections/ProcessSteps";
import ContactBand from "@/components/sections/ContactBand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Services: CRM, automation, analytics and custom software",
  description:
    "CRM and ERP, business process automation, dashboards and BI, restaurant systems, custom software, websites and digital transformation for businesses in Mumbai, Thane and Navi Mumbai.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Services"
        kicker="Seven ways we take manual work off your team."
        lead="Every system runs in the browser on the phones and computers you already have. Pick a service to see what we build and what changes for you."
        crumbs={[{ name: "Services", path: "/services" }]}
      />
      <ServiceGrid heading={false} />
      <ProcessSteps />
      <ContactBand />
    </>
  );
}
