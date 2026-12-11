import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const read = (file) => readFile(resolve(process.cwd(), file), "utf8");

test("regular issue archive keeps only published standard editions and preserves the reader roadmap", async () => {
  const page = await read("app/issues/page.tsx");
  assert.match(page, /\.eq\("status",\s*"published"\)/);
  assert.match(page, /\.eq\("edition_type",\s*"standard"\)/);
  assert.match(page, /ReaderRoadmap/);
  assert.match(page, /oo-issues-featured/);
  assert.match(page, /oo-issues-filter-form/);
});

test("Special Issues remains a separate published collection with the official Webb image credit", async () => {
  const page = await read("app/special-issues/page.tsx");
  assert.match(page, /\.eq\("edition_type",\s*"special"\)/);
  assert.match(page, /cdn\.esawebb\.org/);
  assert.match(page, /esawebb\.org\/images\/weic2205a/);
  assert.match(page, /NASA, ESA, CSA, STScI/);
  assert.match(page, /oo-special-v2-first/);
});

test("both editorial pages provide responsive and reduced-motion design treatments", async () => {
  const css = await read("app/globals.css");
  assert.match(css, /\.oo-issues-masthead/);
  assert.match(css, /\.oo-special-v2-hero/);
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)[\s\S]*?\.oo-special-v2-image>img/);
  assert.match(css, /@media\(max-width:620px\)[\s\S]*?\.oo-special-v2-grid/);
});
