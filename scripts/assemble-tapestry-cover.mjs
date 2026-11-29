import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const partPaths = [
  "assets/tapestry-cover/part-1.b64",
  "assets/tapestry-cover/part-2.b64",
  "assets/tapestry-cover/part-3.b64",
  "assets/tapestry-cover/part-4.b64",
];

const encoded = (
  await Promise.all(partPaths.map((path) => readFile(resolve(root, path), "utf8")))
).map((part) => part.trim()).join("");

if (encoded.length !== 21032) {
  throw new Error(`Tapestry cover transfer is incomplete: expected 21032 base64 characters, received ${encoded.length}.`);
}

const image = Buffer.from(encoded, "base64");
if (
  image.length !== 15774 ||
  image.subarray(0, 4).toString("ascii") !== "RIFF" ||
  image.subarray(8, 12).toString("ascii") !== "WEBP"
) {
  throw new Error("Tapestry cover failed WebP integrity checks; refusing to write a broken image.");
}

const output = resolve(root, "public/images/tapestry-of-worlds-cover.webp");
await mkdir(dirname(output), { recursive: true });
await writeFile(output, image);
console.log(`Prepared the original Tapestry of Worlds cover (${image.length} bytes, 512 × 705 WebP).`);
