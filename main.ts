import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Three cheap ingredients — cabbage, butter, lemon — and one trick:
// charring the cabbage dry before it ever meets the brown butter.
const line =
  "Sear 2cm cabbage wedges dry till black-edged, flip, baste 2 min in foaming brown butter, squeeze over lemon: smoky, silky, caramel-sweet, steakhouse-rich.";

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
