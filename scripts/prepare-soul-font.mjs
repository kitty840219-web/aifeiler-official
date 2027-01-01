import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
const folder = new URL("../public/fonts/soul/", import.meta.url);
const dest = new URL("GenSenRounded2TC-R.otf", folder);
const source = "https://raw.githubusercontent.com/ButTaiwan/gensen-font/d347d3fffcb45e08857052433a0b432ed4f7ace8/otf/TC/GenSenRounded2TC-R.otf";
const checksum = "86b50c3309e232bf51e11c75dbd2f3b37f1efef7e1c02ed221e1d3387d6c38f1";
const valid = data => createHash("sha256").update(data).digest("hex") === checksum;
try { if (valid(await readFile(dest))) { console.log("Full GenSen Round TC font checksum verified"); process.exit(0); } } catch {}
const response = await fetch(source, { signal: AbortSignal.timeout(120000) });
if (!response.ok) throw new Error(`OFL font source HTTP ${response.status}`);
const data = Buffer.from(await response.arrayBuffer());
if (!valid(data)) throw new Error("OFL font checksum mismatch; aborting build rather than installing unverified asset");
await mkdir(folder, { recursive: true });
await writeFile(dest, data);
console.log("Full GenSen Round TC font downloaded and checksum verified");
