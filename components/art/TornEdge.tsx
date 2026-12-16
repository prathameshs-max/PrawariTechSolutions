// A torn-paper edge between a dark and a light section. The shape is fixed (seeded), so it
// renders the same on the server and in the browser.

type Props = { color: string; flip?: boolean; seed?: number; className?: string };

function tornPath(seed: number) {
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const pts: string[] = ["M0 40"];
  let x = 0;
  while (x < 1200) {
    x += 8 + rand() * 26;
    const y = 10 + rand() * 22 + (rand() > 0.85 ? 8 : 0);
    pts.push(`L${Math.min(x, 1200).toFixed(1)} ${y.toFixed(1)}`);
  }
  pts.push("L1200 40 Z");
  return pts.join(" ");
}

export default function TornEdge({ color, flip = false, seed = 7, className = "" }: Props) {
  return (
    <svg
      className={`pointer-events-none absolute left-0 z-10 w-full ${flip ? "top-0 -translate-y-[calc(100%-1px)] rotate-180" : "bottom-0 translate-y-[calc(100%-1px)]"} ${className}`}
      viewBox="0 0 1200 40"
      preserveAspectRatio="none"
      height="28"
      aria-hidden="true"
      focusable="false"
    >
      <path d={tornPath(seed)} fill={color} transform="scale(1,-1) translate(0,-40)" />
    </svg>
  );
}
