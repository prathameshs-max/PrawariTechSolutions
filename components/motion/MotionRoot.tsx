"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { initPageMotion, prefersReducedMotion } from "@/lib/motion/page";
import { bootHero, type HeroHandle } from "@/lib/motion/boot";
import { initTracking } from "@/lib/analytics";

const headerOffset = () => document.querySelector("header")?.offsetHeight ?? 72;

export default function MotionRoot() {
  const path = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth scrolling for the whole visit (desktop wheel; phones keep native scrolling).
  useEffect(() => {
    document.documentElement.classList.add("motion-on");
    const stopTracking = initTracking();
    if (prefersReducedMotion()) return stopTracking;
    const lenis = new Lenis({ lerp: 0.1 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
      stopTracking();
    };
  }, []);

  // Each page: start its motion, and the 3D hero where there is one.
  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true });
    const main = document.getElementById("main");
    if (!main) return;
    const stop = initPageMotion(main);
    let hero: HeroHandle | null = null;
    let cancelled = false;
    bootHero(headerOffset).then((h) => {
      if (cancelled) h?.dispose();
      else {
        hero = h;
        (window as Window & { __hero?: HeroHandle }).__hero = h ?? undefined;
        ScrollTrigger.refresh();
      }
    });
    return () => {
      cancelled = true;
      stop();
      hero?.dispose();
    };
  }, [path]);

  return null;
}
