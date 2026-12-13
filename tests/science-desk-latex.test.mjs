import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("Science Desk equations render with typed, accessible HTML math typography", async () => {
  const page = await read("app/science-desk/page.tsx");
  assert.equal((page.match(/formula: <span className="oo-sd-formula"/g) || []).length, 8);
  assert.match(page, /aria-label="F equals G times m one m two divided by r squared"/);
  assert.match(page, /<sub>1<\/sub>/);
  assert.match(page, /<sup>2<\/sup>/);
  assert.match(page, /oo-math-fraction/);
  assert.doesNotMatch(page, /<math\s|<mrow>|<mi>|<mfrac>/);
});

test("each Science Desk equation exposes LaTeX source and its physical assumptions", async () => {
  const page = await read("app/science-desk/page.tsx");
  assert.match(page, /latex:String\.raw/);
  assert.match(page, /data-latex=\{item\.latex\}/);
  assert.match(page, /View LaTeX source/);
  assert.match(page, /<code>\{item\.latex\}<\/code>/);
  assert.match(page, /orbiting body's mass negligible/i);
  assert.match(page, /Newtonian two-body form/i);
  assert.match(page, /Neglects atmosphere/i);
  for (const tex of [
    String.raw`\frac{m_1m_2}{r^2}`,
    String.raw`\sqrt{\frac{GM}{r}}`,
    String.raw`\frac{L}{4\pi d^2}`,
    String.raw`\frac{1}{2}mv^2`,
    String.raw`\frac{4\pi^2}{GM}a^3`,
  ]) assert.ok(page.includes(tex), "Missing LaTeX source: " + tex);
});

test("equation cards use a readable responsive layout and accessible LaTeX disclosures", async () => {
  const css = await read("app/orbit-expansion.css");
  assert.match(css, /\.oo-sd-equation-grid\s*\{[\s\S]*?grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(css, /\.oo-sd-equation-display \.oo-sd-formula/);
  assert.match(css, /\.oo-math-fraction/);
  assert.match(css, /\.oo-sd-equation-source\s+summary/);
  assert.match(css, /@media\(max-width:640px\)/);
  assert.match(css, /prefers-reduced-motion:reduce/);
});
