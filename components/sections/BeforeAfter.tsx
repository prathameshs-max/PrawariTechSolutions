import Icon from "../ui/Icon";
import SectionHead from "../ui/SectionHead";
import { beforeAfter } from "@/content/home";

export default function BeforeAfter() {
  return (
    <section aria-labelledby="ba-h" className="band bg-paper">
      <div className="wrap">
        <SectionHead id="ba-h" title="What changes after we automate it" kicker="Real work we take off people's plates." />
        <div className="mt-10 overflow-hidden rounded-[var(--radius-card)] border border-line bg-white">
          <div className="hidden grid-cols-[1fr_auto_1fr] gap-6 border-b border-line px-6 py-3 text-[0.9rem] font-semibold text-muted md:grid">
            <span>Before</span><span className="w-6" /><span>After</span>
          </div>
          <ul>
            {beforeAfter.map((r) => (
              <li key={r.before} data-ba-row className="ba-row grid gap-2 border-b border-line px-6 py-5 last:border-b-0 md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-6">
                <span className="ba-old text-muted"><s>{r.before}</s></span>
                <Icon name="arrow" className="ba-arrow hidden h-6 w-6 text-growth md:block" />
                <span className="ba-new flex gap-2.5 font-semibold text-ink">
                  <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-growth" />
                  {r.after}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
