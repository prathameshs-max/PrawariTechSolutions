import Link from "next/link";
import HeritageArches from "../art/HeritageArches";
import TornEdge from "../art/TornEdge";
import { JsonLd, breadcrumbJsonLd } from "@/lib/seo";

export default function PageHero({
  title,
  kicker,
  lead,
  crumbs,
  children,
}: {
  title: string;
  kicker?: string;
  lead?: string;
  crumbs: { name: string; path: string }[];
  children?: React.ReactNode;
}) {
  const trail = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <section className="on-dark relative bg-night text-white">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(90%_90%_at_80%_20%,#1e3a8a_0%,#13276a_45%,#0b1640_100%)]" />
        <div data-parallax="-24" className="absolute inset-x-0 bottom-0 h-[85%]"><HeritageArches className="h-full w-full text-[#4d64c4] opacity-25" /></div>
      </div>
      <div className="wrap relative pb-20 pt-10 md:pb-24 md:pt-14">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-[0.9rem] text-haze">
            {trail.map((c, i) => (
              <li key={c.path} className="flex items-center gap-2">
                {i > 0 && <span aria-hidden="true">/</span>}
                {i < trail.length - 1 ? (
                  <Link href={c.path} className="hover:text-white">{c.name}</Link>
                ) : (
                  <span aria-current="page" className="text-white">{c.name}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <h1 data-intro className="mt-6 max-w-4xl text-[clamp(2.3rem,5vw,4rem)] font-extrabold text-white">{title}</h1>
        {kicker && <p className="kicker mt-4">{kicker}</p>}
        {lead && <p className="mt-5 max-w-[60ch] text-[1.12rem] text-haze">{lead}</p>}
        {children}
      </div>
      <TornEdge color="#0b1640" seed={crumbs.length * 13 + title.length} />
      <JsonLd data={breadcrumbJsonLd(trail)} />
    </section>
  );
}
