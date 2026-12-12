import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("Science Desk renders core equations as accessible native MathML", async () => {
  const page = await read("app/science-desk/page.tsx");
  assert.equal((page.match(/<math display="block"/g) || []).length, 8);
  assert.match(page, /aria-label="F equals G times m one times m two divided by r squared"/);
  assert.match(page, /aria-label="v equals the square root of G M divided by r"/);
  assert.match(page, /<msqrt>/);
  assert.match(page, /<mfrac>/);
  assert.match(page, /<msup>/);
  assert.match(page, /<msub>/);
});

test("each Science Desk equation exposes its LaTeX source and physical assumptions", async () => {
  const page = await read("app/science-desk/page.tsx");
  assert.match(page, /latex:String\.raw/);
  assert.match(page, /data-latex=\{item\.latex\}/);
  assert.match(page, /View LaTeX source/);
  assert.match(page, /<code>\{item\.latex\}<\/code>/);
  assert.match(page, /orbiter's mass negligible|orbiting body's mass negligible/i);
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

test("equation cards use a readable two-column layout and collapse cleanly on phones", async () => {
  const css = await read("app/orbit-expansion.css");
  assert.match(css, /\.oo-sd-equation-grid\s*\{[\s\S]*?grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
  assert.match(css, /\.oo-sd-equation-display\s+math\s*\{/);
  assert.match(css, /\.oo-sd-equation-source\s+summary/);
  assert.match(css, /@media\(max-width:640px\)\s*\{\s*\.oo-sd-equation-grid\s*\{grid-template-columns:1fr\}/);
  assert.match(css, /prefers-reduced-motion:reduce/);
});
