// Fine line drawing of an Indo-Gothic arcade, dome and turrets, in the spirit of Mumbai's
// Victorian-era stone buildings. Original artwork, drawn in code; it inherits the text colour.

type Props = { className?: string; detail?: "full" | "arcade" };

const pointed = (x0: number, x1: number, spring: number, apex: number) => {
  const w = x1 - x0;
  const mid = x0 + w / 2;
  const r = w * 0.82;
  return `M${x0} ${spring} A${r} ${r} 0 0 1 ${mid} ${apex} A${r} ${r} 0 0 1 ${x1} ${spring}`;
};

const onion = (cx: number, base: number, w: number, h: number) => {
  const l = cx - w / 2, r = cx + w / 2;
  return `M${l} ${base} C${l - w * 0.15} ${base - h * 0.45} ${cx - w * 0.18} ${base - h * 0.7} ${cx} ${base - h} C${cx + w * 0.18} ${base - h * 0.7} ${r + w * 0.15} ${base - h * 0.45} ${r} ${base}`;
};

export default function HeritageArches({ className, detail = "full" }: Props) {
  const base = 420;
  const spring = 290;
  const apex = 200;
  const bays = 8;
  const bayW = 1200 / bays;
  const col = 14;

  const arches: string[] = [];
  const inner: string[] = [];
  const columns: string[] = [];
  const trefoils: { x: number; y: number }[] = [];

  for (let i = 0; i < bays; i++) {
    const x0 = i * bayW + col;
    const x1 = (i + 1) * bayW - col;
    arches.push(`M${x0} ${base} V${spring} ` + pointed(x0, x1, spring, apex).slice(`M${x0} ${spring} `.length) + ` V${base}`);
    inner.push(pointed(x0 + 10, x1 - 10, spring, apex + 14));
    columns.push(`M${i * bayW - col} ${base} V${spring - 6} M${i * bayW + col} ${base} V${spring - 6}`);
    trefoils.push({ x: i * bayW + bayW / 2, y: apex + 46 });
  }
  columns.push(`M${1200 - col} ${base} V${spring - 6}`);

  const parapet = Array.from({ length: 40 }, (_, i) => i * 30 + 15);

  return (
    <svg
      className={className}
      viewBox="0 0 1200 420"
      preserveAspectRatio="xMidYMax slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      {/* arcade */}
      <path d={arches.join(" ")} />
      <path d={inner.join(" ")} strokeOpacity="0.55" />
      <path d={columns.join(" ")} strokeOpacity="0.7" />
      {trefoils.map((t) => (
        <g key={t.x} strokeOpacity="0.6">
          <circle cx={t.x} cy={t.y} r="9" />
          <circle cx={t.x - 11} cy={t.y + 10} r="7" />
          <circle cx={t.x + 11} cy={t.y + 10} r="7" />
        </g>
      ))}
      {/* cornice and parapet */}
      <path d={`M0 ${apex - 16} H1200 M0 ${apex - 26} H1200`} strokeOpacity="0.8" />
      {parapet.map((x) => (
        <path key={x} d={`M${x - 8} ${apex - 26} V${apex - 40} Q${x} ${apex - 50} ${x + 8} ${apex - 40} V${apex - 26}`} strokeOpacity="0.45" />
      ))}
      {detail === "full" && (
        <g>
          {/* central dome with ribs */}
          <path d={`M470 ${apex - 40} H730 M470 ${apex - 40} V${apex - 76} H730 V${apex - 40}`} strokeOpacity="0.8" />
          <path d={onion(600, apex - 76, 230, 150)} />
          <path d={`M600 ${apex - 226} V${apex - 262} M590 ${apex - 246} H610`} />
          <path d={`M600 ${apex - 76} C585 ${apex - 120} 585 ${apex - 180} 600 ${apex - 226} M600 ${apex - 76} C615 ${apex - 120} 615 ${apex - 180} 600 ${apex - 226} M540 ${apex - 76} C548 ${apex - 140} 575 ${apex - 195} 600 ${apex - 226} M660 ${apex - 76} C652 ${apex - 140} 625 ${apex - 195} 600 ${apex - 226}`} strokeOpacity="0.45" />
          <circle cx="600" cy={apex - 58} r="12" strokeOpacity="0.7" />
          {/* side turrets */}
          {[150, 1050].map((x) => (
            <g key={x}>
              <path d={`M${x - 34} ${apex - 40} V${apex - 70} H${x + 34} V${apex - 40}`} strokeOpacity="0.8" />
              <path d={onion(x, apex - 70, 64, 70)} />
              <path d={`M${x} ${apex - 140} V${apex - 160}`} />
            </g>
          ))}
          {[375, 825].map((x) => (
            <g key={x} strokeOpacity="0.7">
              <path d={`M${x - 20} ${apex - 40} V${apex - 58} H${x + 20} V${apex - 40}`} />
              <path d={onion(x, apex - 58, 38, 44)} />
            </g>
          ))}
        </g>
      )}
      <path d={`M0 ${base - 1} H1200`} />
    </svg>
  );
}
