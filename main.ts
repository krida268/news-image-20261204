import { copyFileSync, existsSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry builder for make.fun bounty "Sum up 4 December's world news in one image".
// The artwork ships beside this file as entry.png; the job is only to publish it
// into the harness output directory, byte for byte.
const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(outDir, "entry.png");

if (!existsSync(source)) {
  throw new Error(`entry.png not found beside main.ts: ${source}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, target);

const { size } = statSync(target);
console.log(`entry.png written to ${target} (${size} bytes)`);
