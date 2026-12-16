import Hero from "@/components/sections/Hero";
import IndustryStrip from "@/components/sections/IndustryStrip";
import ServiceGrid from "@/components/sections/ServiceGrid";
import BeforeAfter from "@/components/sections/BeforeAfter";
import IndustryCards from "@/components/sections/IndustryCards";
import WorkShowcase from "@/components/sections/WorkShowcase";
import WhyPrawari from "@/components/sections/WhyPrawari";
import ProcessSteps from "@/components/sections/ProcessSteps";
import FAQ from "@/components/sections/FAQ";
import ContactBand from "@/components/sections/ContactBand";

export default function Home() {
  return (
    <>
      <Hero />
      <IndustryStrip />
      <ServiceGrid />
      <BeforeAfter />
      <IndustryCards />
      <WorkShowcase />
      <WhyPrawari />
      <ProcessSteps />
      <FAQ />
      <ContactBand />
    </>
  );
}
