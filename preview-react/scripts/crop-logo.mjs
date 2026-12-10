import sharp from "sharp";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const source = resolve(here, "../public/assets/isolabellart-logo.webp");
const output = resolve(here, "../public/assets/isolabellart-logo-cropped.webp");

// Trim only the transparent perimeter; the original source asset remains untouched.
await sharp(source)
  .trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 1 })
  .webp({ lossless: true })
  .toFile(output);
console.log("Generated physically trimmed logo:", output);
