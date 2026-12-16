import PageHero from "@/components/sections/PageHero";
import WorkShowcase from "@/components/sections/WorkShowcase";
import BeforeAfter from "@/components/sections/BeforeAfter";
import ContactBand from "@/components/sections/ContactBand";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Our work: restaurant system demo and live QR menu",
  description: "Try the Spice N Fire restaurant system demo and see Annam Restaurant's live QR ordering menu, built by Prawari Tech Solutions in Mumbai.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <PageHero
        title="Our work"
        kicker="Try it yourself: the demos are live."
        lead="Spice N Fire is a demo system with sample data you can log in to. Annam's QR menu is live at the restaurant in Dombivli East."
        crumbs={[{ name: "Work", path: "/work" }]}
      />
      <WorkShowcase heading={false} full />
      <BeforeAfter />
      <ContactBand />
    </>
  );
}
