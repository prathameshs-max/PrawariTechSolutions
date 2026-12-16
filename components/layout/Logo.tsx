export default function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <svg viewBox="0 0 96 96" className="h-10 w-10" aria-hidden="true">
        <rect x="12" y="58" width="18" height="28" rx="4" fill={onDark ? "#5f7ee8" : "#1E3A8A"} />
        <rect x="39" y="44" width="18" height="42" rx="4" fill={onDark ? "#5f7ee8" : "#1E3A8A"} />
        <rect x="66" y="30" width="18" height="56" rx="4" fill="#16A34A" />
        <path d="M12 42 L38 24 L54 32 L80 10" fill="none" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M66 10 H80 V24" fill="none" stroke="#16A34A" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="leading-none">
        <span className={`block text-[1.35rem] font-extrabold tracking-tight ${onDark ? "text-white" : "text-ink"}`}>
          Prawari <span className="text-growth">Tech</span>
        </span>
        <span className={`mt-1 block text-[0.78rem] font-medium ${onDark ? "text-haze" : "text-muted"}`}>Automate. Simplify. Grow.</span>
      </span>
    </span>
  );
}
