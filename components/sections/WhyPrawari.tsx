import Icon from "../ui/Icon";
import SectionHead from "../ui/SectionHead";
import { whyPrawari } from "@/content/home";

export default function WhyPrawari() {
  return (
    <section aria-labelledby="why-h" className="band bg-paper">
      <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.6fr]">
        <SectionHead
          id="why-h"
          title="Why businesses choose Prawari"
          kicker="Small team, clear steps, software that earns its keep."
          lead="We're a Mumbai software firm registered as an MSME. You deal directly with the people who build your system."
        />
        <ul data-stagger className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {whyPrawari.map((w) => (
            <li key={w.title} className="flex gap-4">
              <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-growth/10 text-growth">
                <Icon name="check" className="h-5 w-5" />
              </span>
              <span>
                <h3 className="text-[1.15rem] font-bold">{w.title}</h3>
                <p className="mt-1 text-[0.98rem] text-muted">{w.text}</p>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
