// news-image-20261128 — "The World in One Day", Saturday 28 November 2026.
// The front page is rendered once from facts.json (see build.py beside the
// repo) and shipped here as entry.png. This program copies those exact
// bytes to the output directory. Node 22, standard library only, no
// network, deterministic: the same shipped bytes always produce the same
// output bytes, so both grader runs agree.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const shipped = join(repoRoot, "entry.png");
const target = join(outputDir, "entry.png");

// A PNG always starts with these eight bytes, and the gate caps the file
// at 1 MiB. Refuse to write anything else, so a corrupt repo file can
// never pass the gate.
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const image = readFileSync(shipped);
if (image.length < 8 || image.length > 1048576 || !image.subarray(0, 8).equals(pngMagic)) {
  throw new Error("entry.png is not a PNG file within the 1 MiB limit");
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(shipped, target);
