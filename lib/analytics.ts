// Sends the five tracked actions to Google Tag Manager's dataLayer.
// Nothing is sent anywhere until a GTM container ID is set (NEXT_PUBLIC_GTM_ID), because without
// it the GTM script is never loaded and window.dataLayer stays a local list.
type DL = { push: (o: Record<string, unknown>) => void };

export const trackedEvents = ["form_submit", "whatsapp_click", "phone_click", "email_click", "consultation_cta"] as const;

export function track(event: string, detail: Record<string, unknown> = {}) {
  const w = window as Window & { dataLayer?: DL & unknown[] };
  w.dataLayer = w.dataLayer || ([] as unknown as DL & unknown[]);
  w.dataLayer.push({ event, ...detail });
}

export function initTracking() {
  const onClick = (e: MouseEvent) => {
    const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
    if (!el) return;
    const name = el.dataset.track!;
    if (name === "consultation_cta" && el.tagName === "BUTTON") return; // the form reports its own submit
    track(name, { link_url: (el as HTMLAnchorElement).href || undefined, link_text: el.textContent?.trim().slice(0, 80) });
  };
  const onCustom = (e: Event) => {
    const d = (e as CustomEvent<{ event: string }>).detail;
    if (d?.event) track(d.event);
  };
  document.addEventListener("click", onClick);
  window.addEventListener("prawari:track", onCustom);
  return () => {
    document.removeEventListener("click", onClick);
    window.removeEventListener("prawari:track", onCustom);
  };
}
