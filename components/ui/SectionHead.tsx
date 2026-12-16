export default function SectionHead({
  title,
  kicker,
  lead,
  id,
  onDark = false,
  align = "left",
  as: Tag = "h2",
}: {
  title: string;
  kicker?: string;
  lead?: string;
  id?: string;
  onDark?: boolean;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <div className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      <Tag id={id} className={`font-extrabold ${Tag === "h1" ? "text-[clamp(2.3rem,5vw,4rem)]" : "text-[clamp(2rem,4vw,3.25rem)]"} ${onDark ? "text-white" : "text-ink"}`}>
        {title}
      </Tag>
      {kicker && <p className="kicker mt-3">{kicker}</p>}
      {lead && <p className={`mt-4 max-w-[62ch] text-[1.08rem] ${align === "center" ? "mx-auto" : ""} ${onDark ? "text-haze" : "text-muted"}`}>{lead}</p>}
    </div>
  );
}
