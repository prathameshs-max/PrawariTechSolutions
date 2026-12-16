// Decides whether this visitor gets the live 3D hero or the still image, and starts it.
import { prefersReducedMotion } from "./page";

type NetInfo = { saveData?: boolean; effectiveType?: string };

export function canRun3D() {
  if (prefersReducedMotion()) return false;
  const nav = navigator as Navigator & { connection?: NetInfo; deviceMemory?: number };
  if (nav.connection?.saveData) return false;
  if (nav.connection?.effectiveType && /(^|-)2g$/.test(nav.connection.effectiveType)) return false;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory < 2) return false;
  try {
    const c = document.createElement("canvas");
    // Refuse contexts the browser itself flags as slow (no usable graphics chip).
    const opts = { failIfMajorPerformanceCaveat: true };
    const gl = (c.getContext("webgl2", opts) || c.getContext("webgl", opts)) as WebGLRenderingContext | null;
    if (!gl) return false;
    // Software renderers draw 3D on the CPU: the still image is faster and looks the same.
    const info = gl.getExtension("WEBGL_debug_renderer_info");
    const name = String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
    if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(name)) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/** Resolves once the page has loaded and the browser has a quiet moment, so the 3D never competes with first paint. */
function afterLoadAndIdle() {
  return new Promise<void>((resolve) => {
    const idle = () => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
      if (ric) ric(() => resolve(), { timeout: 1500 });
      else setTimeout(resolve, 200);
    };
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
  });
}

export type HeroHandle = { dispose: () => void; renderAt: (p: number, seconds?: number) => void };

export async function bootHero(headerOffset: () => number): Promise<HeroHandle | null> {
  const track = document.getElementById("hero-track");
  const hero = document.getElementById("hero");
  const canvas = document.getElementById("hero-canvas") as HTMLCanvasElement | null;
  if (!track || !hero || !canvas || !canRun3D()) return null;

  // Layout switches now (no jump later); the 3D engine itself waits for a quiet moment.
  track.classList.add("hero-3d");
  try {
    await afterLoadAndIdle();
    // The visitor may have left the page while we waited.
    if (!track.isConnected) return null;
    // Loaded only now, so visitors who get the still image never download three.js.
    await document.fonts?.ready;
    const { initHero3D } = await import("./hero3d");
    const handle = initHero3D({
      track,
      hero,
      canvas,
      steps: Array.from(document.querySelectorAll<HTMLElement>("#hero-steps > li")),
      fill: document.getElementById("hero-fill"),
      headerOffset,
    });
    requestAnimationFrame(() => track.classList.add("hero-ready"));
    return handle;
  } catch {
    track.classList.remove("hero-3d", "hero-ready");
    return null;
  }
}
