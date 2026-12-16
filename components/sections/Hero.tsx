import Image from "next/image";
import Link from "next/link";
import HeritageArches from "../art/HeritageArches";
import TornEdge from "../art/TornEdge";
import { hero } from "@/content/home";
import { consultationWa } from "@/content/company";

// Two modes from one markup. Without 3D (no WebGL, reduced motion, data saver) it is a normal hero
// with a still image. With 3D the track grows tall, the hero sticks, and scrolling plays the story.
export default function Hero() {
  return (
    <div id="hero-track" className="hero-track relative">
      <section id="hero" aria-labelledby="hero-h" className="hero on-dark relative overflow-hidden bg-night text-white">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 bg-[radial-gradient(110%_80%_at_72%_30%,#1e3a8a_0%,#13276a_42%,#0b1640_100%)]" />
          <div data-parallax="-30" className="absolute inset-x-0 bottom-0 h-[78%]">
            <HeritageArches className="h-full w-full text-[#4d64c4] opacity-35" />
          </div>
        </div>
        <canvas id="hero-canvas" className="hero-canvas pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" />
        <div className="hero-shade pointer-events-none absolute inset-0" aria-hidden="true" />

        <div className="hero-body wrap relative">
          <div className="hero-grid grid items-center gap-10 pb-14 pt-12 lg:grid-cols-[1.2fr_1fr] lg:pb-20 lg:pt-20">
            <div className="hero-text">
              <h1 id="hero-h" data-intro className="text-[clamp(2.4rem,4.4vw,3.9rem)] font-extrabold text-white">{hero.title}</h1>
              <p data-intro className="kicker mt-4">Automate. Simplify. Grow.</p>
              <p data-intro className="hero-lead mt-5 max-w-[54ch] text-[1.12rem] text-haze">{hero.lead}</p>
              <div data-intro className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-mint" data-track="consultation_cta">Get a free consultation</Link>
                <Link href="/services" className="btn btn-ghost text-white">Explore our services</Link>
              </div>
              <p data-intro className="hero-wa mt-6 text-[0.95rem] text-haze">
                Prefer WhatsApp?{" "}
                <a href={consultationWa} target="_blank" rel="noopener" className="font-semibold text-mint underline underline-offset-4" data-track="whatsapp_click">
                  Message us now
                </a>
              </p>
            </div>
            <div className="hero-still relative lg:scale-[1.04]">
              <Image
                src="/hero-scene.webp"
                alt="A WhatsApp enquiry on a phone, a CRM lead list, a follow-up bell and a paid invoice, beside Prawari's rising growth bars"
                width={1400}
                height={843}
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="h-auto w-full"
              />
            </div>
          </div>

          <div className="hero-story pb-16">
            <p className="hero-story-title mb-4 text-[0.95rem] text-haze">One enquiry, handled automatically (sample data).<span className="only-3d"> Scroll to follow it.</span></p>
            <ol id="hero-steps" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {hero.story.map((s, i) => (
                <li key={s.title} className={`hero-step rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm ${i === 0 ? "on" : ""}`}>
                  <span className="text-[0.82rem] font-semibold text-mint">Step {i + 1}</span>
                  <b className="mt-1 block leading-snug text-white">{s.title}</b>
                  <span className="hero-step-text mt-1 block text-[0.9rem] leading-snug text-haze">{s.text}</span>
                </li>
              ))}
            </ol>
            <div className="hero-progress mt-4 h-[3px] overflow-hidden rounded bg-white/15" aria-hidden="true">
              <i id="hero-fill" className="block h-full origin-left scale-x-0 bg-mint" />
            </div>
          </div>
        </div>
      </section>
      <TornEdge color="#0b1640" seed={11} />
    </div>
  );
}
