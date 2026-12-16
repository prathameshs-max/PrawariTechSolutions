// Runs automatically before every build (npm "prebuild").
// 1. Copies the demo videos, posters and QR code from /assets (kept from the first site) into /public/assets.
// 2. Decodes the hero still, stored as text so it can be committed with the code.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const root = process.cwd();
const from = join(root, "assets");
const to = join(root, "public", "assets");

if (existsSync(from)) {
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
  console.log(`prepare-assets: copied ${readdirSync(from).length} files to public/assets`);
}

const src = join(root, "assets-src");
if (existsSync(src)) {
  for (const f of readdirSync(src).filter((n) => n.endsWith(".b64"))) {
    const out = join(root, "public", f.replace(/\.b64$/, ""));
    writeFileSync(out, Buffer.from(readFileSync(join(src, f), "utf8"), "base64"));
    console.log(`prepare-assets: wrote public/${f.replace(/\.b64$/, "")}`);
  }
}
