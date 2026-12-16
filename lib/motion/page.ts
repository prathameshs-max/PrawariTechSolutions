// Page motion, applied to whatever page is on screen. Content is fully visible without it:
// every effect starts from the finished state's opposite only once this code runs.
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function initPageMotion(root: HTMLElement) {
  if (prefersReducedMotion()) {
    document.documentElement.classList.remove("motion-pending");
    root.querySelectorAll<HTMLElement>("[data-ba-row]").forEach((r) => r.classList.add("done"));
    return () => {};
  }
  const cleanups: (() => void)[] = [];

  const ctx = gsap.context(() => {
    // Hero entrance: one short, ordered sequence on load.
    // Headlines stay visible from the first paint (they are what Google times as "page shown") and only rise;
    // the lines around them fade in.
    const intro = Array.from(root.querySelectorAll<HTMLElement>("[data-intro]"));
    intro.forEach((el, i) => {
      const headline = el.tagName === "H1";
      gsap.fromTo(
        el,
        { y: headline ? 14 : 22, opacity: headline ? 1 : 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power3.out", delay: 0.05 + i * 0.08 },
      );
    });
    document.documentElement.classList.remove("motion-pending");

    // Cards and steps arrive in a short stagger as their group scrolls into view.
    root.querySelectorAll<HTMLElement>("[data-stagger]").forEach((group) => {
      const items = Array.from(group.children) as HTMLElement[];
      gsap.from(items, {
        y: 28,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.07,
        scrollTrigger: { trigger: group, start: "top 85%", once: true },
      });
    });

    // Before and after: the old way gets struck through, then the new way lights up.
    root.querySelectorAll<HTMLElement>("[data-ba-row]").forEach((row, i) => {
      ScrollTrigger.create({
        trigger: row,
        start: "top 88%",
        once: true,
        onEnter: () => window.setTimeout(() => row.classList.add("done"), (i % 5) * 140),
      });
    });

    // Line art drifts a little slower than the page.
    root.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
      const amount = Number(el.dataset.parallax) || 30;
      gsap.fromTo(el, { y: -amount }, {
        y: amount,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
      });
    });

    // Large 3D words slide sideways as their section passes.
    root.querySelectorAll<HTMLElement>("[data-drift]").forEach((el) => {
      const amount = Number(el.dataset.drift) || 80;
      gsap.fromTo(el, { x: amount }, {
        x: -amount,
        ease: "none",
        scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
  }, root);
  cleanups.push(() => ctx.revert());

  // Cards lean slightly toward the pointer (mouse only).
  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    root.querySelectorAll<HTMLElement>("[data-tilt]").forEach((card) => {
      const move = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--ry", `${(x * 5).toFixed(2)}deg`);
        card.style.setProperty("--rx", `${(-y * 5).toFixed(2)}deg`);
      };
      const leave = () => {
        card.style.setProperty("--ry", "0deg");
        card.style.setProperty("--rx", "0deg");
      };
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
      });
    });
  }

  ScrollTrigger.refresh();
  return () => cleanups.forEach((c) => c());
}
