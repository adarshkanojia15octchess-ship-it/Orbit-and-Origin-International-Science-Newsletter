import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const read = (file) => readFile(resolve(process.cwd(), file), "utf8");

test("homepage uses the bundled Tapestry of Worlds cover artwork", async () => {
  const homepage = await read("app/page.tsx");
  assert.match(homepage, /cover:\s*"\/images\/tapestry-of-worlds-cover\.webp"/);
  assert.doesNotMatch(homepage, /simg\.pothi\.com/);
});

test("Science Desk uses a compact date marker and exposes the Orbit Laboratory", async () => {
  const [page, calculator, styles] = await Promise.all([
    read("app/science-desk/page.tsx"),
    read("app/science-desk/orbit-calculator.tsx"),
    read("app/orbit-expansion.css"),
  ]);
  assert.match(page, /OrbitCalculator/);
  assert.match(page, /String\(todayDate\.getUTCDate\(\)\)\.padStart\(2,\s*"0"\)/);
  assert.match(calculator, /Math\.sqrt\(EARTH_GRAVITATIONAL_PARAMETER \/ orbitRadiusMetres\)/);
  assert.match(calculator, /Math\.sqrt\(orbitRadiusMetres \*\* 3 \/ EARTH_GRAVITATIONAL_PARAMETER\)/);
  assert.match(calculator, /aria-live="polite"/);
  assert.match(styles, /\.oo-sd-day-number[\s\S]*?font-variant-numeric:tabular-nums/);
  assert.match(styles, /\.oo-sd-orbit-lab-grid/);
});

test("Special Issues records a server diagnostic and offers a manual retry", async () => {
  const page = await read("app/special-issues/page.tsx");
  assert.match(page, /console\.error\("\[Special Issues\]/);
  assert.match(page, /oo-special-v2-error-retry/);
});
