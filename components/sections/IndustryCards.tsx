import Link from "next/link";
import HeritageArches from "../art/HeritageArches";
import TornEdge from "../art/TornEdge";
import SectionHead from "../ui/SectionHead";
import ExtrudedWord from "../art/ExtrudedWord";
import { industries } from "@/content/industries";

export default function IndustryCards() {
  return (
    <section aria-labelledby="ind-h" className="on-dark band relative bg-night text-white">
      <TornEdge color="#0b1640" flip seed={23} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden"><div data-parallax="24" className="absolute inset-x-0 top-0 h-[300px]"><HeritageArches className="h-full w-full rotate-180 text-[#3b4f9c] opacity-25" detail="arcade" /></div></div>
      <ExtrudedWord word="Mumbai" className="absolute right-[2%] top-14 hidden lg:block" />
      <div className="wrap relative">
        <SectionHead
          id="ind-h"
          onDark
          title="Who we build for"
          kicker="From kitchens in Thane to trading offices in Navi Mumbai."
          lead="The tools differ by industry, but the problems rhyme: enquiries lost in chats, stock counted by hand, reports built every evening."
        />
        <ul data-stagger className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius-card)] border border-white/10 bg-white/10">
          {industries.map((ind) => (
            <li key={ind.slug} className="bg-night">
              <Link href={`/industries/${ind.slug}`} className="group grid gap-4 p-6 transition-colors hover:bg-white/[0.05] md:grid-cols-[1fr_1.2fr_auto] md:items-center md:gap-8 md:p-8">
                <h3 className="text-[1.45rem] font-bold text-white">{ind.title}</h3>
                <p className="text-haze">{ind.short}</p>
                <span className="font-semibold text-mint">See solutions</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <TornEdge color="#0b1640" seed={31} />
    </section>
  );
}
