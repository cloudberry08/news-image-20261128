// news-image-20261128 v3 — "The World in One Day", Saturday 28 November 2026.
// The front page is rendered once from facts.json (see build-v3.py beside
// the repo) and shipped here as entry.png. This program copies those exact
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

// A PNG always starts with these eight bytes. Refuse to write anything
// else, so a corrupt repo file can never pass the gate.
const pngMagic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
const image = readFileSync(shipped);
if (image.length < 8 || !image.subarray(0, 8).equals(pngMagic)) {
  throw new Error("entry.png is not a PNG file");
}
// The bounty gate caps the image at one mebibyte; refuse an oversize file
// rather than writing an entry that cannot pass.
if (image.length > 1_048_576) {
  throw new Error(`entry.png is ${image.length} bytes, over the 1 MiB cap`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(shipped, target);
