import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Prawari Tech Solutions: CRM, automation and software in Mumbai";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

const fontDir = join(process.cwd(), "node_modules/@fontsource/bricolage-grotesque/files");

export default async function Image() {
  const [bold, heavy] = await Promise.all([
    readFile(join(fontDir, "bricolage-grotesque-latin-700-normal.woff")),
    readFile(join(fontDir, "bricolage-grotesque-latin-800-normal.woff")),
  ]);
  const bar = (h: number, color: string) => (
    <div style={{ width: 58, height: h, background: color, borderRadius: 12, marginLeft: 26 }} />
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "linear-gradient(135deg, #1e3a8a 0%, #13276a 45%, #0b1640 100%)",
          padding: "72px 80px",
          fontFamily: "Bricolage",
          color: "white",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: 760 }}>
          <div style={{ display: "flex", fontSize: 40, fontWeight: 800 }}>
            Prawari&nbsp;<span style={{ color: "#16a34a" }}>Tech</span>
          </div>
          <div style={{ display: "flex", fontSize: 66, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1.5 }}>
            Software that runs the busywork, so your business can grow.
          </div>
          <div style={{ display: "flex", fontSize: 28, fontWeight: 700, color: "#c2cdf5" }}>
            CRM · Automation · Dashboards · Custom software · Mumbai, Thane, Navi Mumbai
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", paddingBottom: 30 }}>
          {bar(150, "#3b5bdb")}
          {bar(225, "#2f4fc9")}
          {bar(300, "#16a34a")}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bricolage", data: bold, weight: 700, style: "normal" },
        { name: "Bricolage", data: heavy, weight: 800, style: "normal" },
      ],
    },
  );
}
