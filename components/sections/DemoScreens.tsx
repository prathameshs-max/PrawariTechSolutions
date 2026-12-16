"use client";

import Image from "next/image";
import { useState } from "react";
import { spiceNFire } from "@/content/work";

export default function DemoScreens() {
  const [active, setActive] = useState(0);
  const s = spiceNFire.screens[active];

  const onKey = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const n = spiceNFire.screens.length;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const next = (active + (e.key === "ArrowRight" ? 1 : n - 1)) % n;
      setActive(next);
      document.getElementById(`demo-tab-${next}`)?.focus();
    }
  };

  return (
    <div className="min-w-0">
      <div role="tablist" aria-label="Spice N Fire screens" className="flex gap-2 overflow-x-auto pb-1">
        {spiceNFire.screens.map((t, i) => (
          <button
            key={t.key}
            id={`demo-tab-${i}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls="demo-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={onKey}
            className={`min-h-11 shrink-0 rounded-full border px-4 text-[0.92rem] font-semibold transition-colors ${i === active ? "border-brand bg-brand text-white" : "border-line text-ink hover:bg-paper"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div id="demo-panel" role="tabpanel" aria-labelledby={`demo-tab-${active}`} className="mt-4 overflow-hidden rounded-xl border border-line bg-night">
        {s.video ? (
          <video key={s.video} className="aspect-video w-full" src={s.video} poster={s.poster} autoPlay muted loop playsInline preload="metadata" aria-label={s.alt} />
        ) : (
          <Image key={s.image} src={s.image!} alt={s.alt} width={1200} height={526} className="aspect-video w-full object-contain" />
        )}
      </div>
    </div>
  );
}
