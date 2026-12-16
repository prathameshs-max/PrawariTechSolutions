import { industryTicker } from "@/content/home";

// The kinds of businesses we work with, as a slow marquee that pauses on hover.
// With reduced motion it becomes a plain wrapped list (the repeat is hidden).
export default function IndustryStrip() {
  const chip = "shrink-0 rounded-full border border-line px-3.5 py-1.5 text-[0.92rem] text-muted";
  return (
    <div className="border-b border-line bg-white pb-8 pt-14">
      <div className="wrap flex flex-col gap-4 md:flex-row md:items-center">
        <p className="kicker shrink-0 text-[1.15rem]">Built for</p>
        <div className="marquee min-w-0 flex-1">
          <div className="marquee-row">
            <ul className="marquee-set">
              {industryTicker.map((t) => (
                <li key={t} className={chip}>{t}</li>
              ))}
            </ul>
            <ul className="marquee-set marquee-copy" aria-hidden="true">
              {industryTicker.map((t) => (
                <li key={t} className={chip}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
