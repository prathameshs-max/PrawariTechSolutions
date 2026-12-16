// Line icons drawn for the site (24 x 24 grid, 1.75 stroke). They inherit the text colour.

const paths: Record<string, string> = {
  crm: "M4 5h16v14H4z M4 9h16 M8 13h5 M8 16h8 M16 13h1",
  flow: "M5 6h5v4H5z M14 14h5v4h-5z M7.5 10v3.5a1.5 1.5 0 0 0 1.5 1.5H14 M14 6h5v4h-5z M10 8h4",
  chart: "M4 20V4 M4 20h16 M8 16v-4 M12 16V8 M16 16v-6 M7 9l4-3 3 2 5-4",
  plate: "M12 4a8 8 0 1 0 0 16a8 8 0 0 0 0-16z M12 8a4 4 0 1 0 0 8a4 4 0 0 0 0-8z M2 5v4a2 2 0 0 0 2 2v9 M22 4v16 M22 4c-2 1-3 3-3 6h3",
  code: "M8 8l-4 4 4 4 M16 8l4 4-4 4 M13.5 5l-3 14",
  globe: "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18z M3 12h18 M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9 M12 3c-2.5 2.5-3.5 5.5-3.5 9s1 6.5 3.5 9",
  layers: "M12 3l9 5-9 5-9-5z M3 13l9 5 9-5 M3 17.5l9 5 9-5",
  whatsapp: "M4 20l1.3-3.9A8 8 0 1 1 8 19z M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.4-1.8-1.2-2.2-2.2l1-1-1-2-1.3 1.2",
  phone: "M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z",
  mail: "M3 6h18v12H3z M3 7l9 6 9-6",
  arrow: "M5 12h14 M13 6l6 6-6 6",
  check: "M5 12.5l4.5 4.5L19 7.5",
  pin: "M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z M12 7.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5z",
  clock: "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18z M12 7v5l3 2",
};

export type IconName = keyof typeof paths;

export default function Icon({ name, className = "h-6 w-6", title }: { name: string; className?: string; title?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d={paths[name] ?? paths.arrow} />
    </svg>
  );
}
