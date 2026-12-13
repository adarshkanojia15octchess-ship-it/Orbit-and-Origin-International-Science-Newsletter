import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("Science Desk uses one UTC clock reading for its date label and milestone", async () => {
  const page = await read("app/science-desk/page.tsx");
  assert.match(page, /const todayDate = new Date\(\);/);
  assert.match(page, /getUtcDateKey\(todayDate\)/);
  assert.match(page, /\.format\(todayDate\)/);
  assert.equal((page.match(/new Date\(\)/g) || []).length, 1);
  assert.match(page, /timeZone:\s*"UTC"/);
});

test("Visual Archive streams its editorial cards before bounded NASA imagery resolves", async () => {
  const page = await read("app/gallery/page.tsx");
  const helper = await read("lib/science/nasa-images.ts");
  assert.match(page, /import \{ Suspense \} from "react"/);
  assert.match(page, /<Suspense fallback=\{<VisualArchiveCards images=\{pendingImages\} pending \/>\}>/);
  assert.match(page, /async function VisualArchiveResults\(\)/);
  assert.match(page, /searchNasaImages\(collection\.map\(\(item\) => item\.query\), 4500\)/);
  assert.match(page, /aria-busy=\{pending\}/);
  assert.match(page, /Source image temporarily unavailable/);
  assert.match(helper, /export async function searchNasaImages\(/);
  assert.match(helper, /new AbortController\(\)/);
  assert.match(helper, /setTimeout\(/);
  assert.match(helper, /controller\.abort\(/);
  assert.match(helper, /clearTimeout\(deadline\)/);
  assert.match(helper, /searchNasaImage\(queries\[currentIndex\], controller\.signal\)/);
  assert.match(helper, /maxConcurrentSearches = Math\.min\(3, queries\.length\)/);
  assert.match(helper, /Array\.from\(\{ length: maxConcurrentSearches \}/);
  assert.match(helper, /results\[currentIndex\] = await searchNasaImage/);
  assert.match(helper, /If only the[\s\S]*?optional asset-manifest lookup is cancelled/);
  assert.match(helper, /return safeNasaAssetUrl\(fallback\);/);
  assert.doesNotMatch(helper, /if \(signal\?\.aborted\) return null/);
});

test("About page also uses the shared image deadline and retains the emblem", async () => {
  const about = await read("app/about/page.tsx");
  assert.match(about, /import Image from "next\/image"/);
  assert.match(about, /searchNasaImages\(\[/);
  assert.match(about, /\], 4500\)/);
  assert.match(about, /oo-about-identity/);
  assert.match(about, /orbit-origin-mark\.webp/);
  assert.match(about, /Inspired by the spirit of Sputnik/);
});

test("grouped public navigation includes the Science Desk and Visual Archive without expanding reader access", async () => {
  const layout = await read("app/layout.tsx");
  const header = await read("components/site-header.tsx");
  assert.ok(layout.includes('{ label: "Visual Archive", href: "/gallery" }'));
  assert.ok(layout.includes('{ label: "Science Desk", href: "/science-desk" }'));
  assert.ok(layout.includes('label: "Read"'));
  assert.ok(layout.includes('label: "Explore"'));
  assert.ok(layout.includes('label: "Science"'));
  assert.ok(layout.includes("publicNavSections[0]"));
  assert.ok(layout.includes('label: "Founder Workspace"'));
  assert.ok(layout.includes("footer-brand"));
  assert.ok(header.includes("site-brand"));
});

test("expanded header has separate layout tracks and compact tablet/mobile breakpoints", async () => {
  const css = await read("app/orbit-expansion.css");
  assert.match(css, /\.site-header\s*\{[^}]*display:grid/);
  assert.match(css, /grid-template-columns:max-content minmax\(0,1fr\) max-content/);
  assert.match(css, /@media\(max-width:1120px\)/);
  assert.match(css, /@media\(max-width:640px\)/);
  assert.match(css, /prefers-reduced-motion:reduce/);
});

test("Science Desk retains its quiz, downloadable field notes and source-linked milestones", async () => {
  const page = await read("app/science-desk/page.tsx");
  const quiz = await read("app/science-desk/quick-quiz.tsx");
  const notes = await read("public/downloads/orbit-origin-field-notes.md");
  assert.match(page, /QuickQuiz/);
  assert.match(page, /downloads\/orbit-origin-field-notes\.md/);
  assert.match(page, /sourceLabel/);
  assert.match(quiz, /aria-pressed=\{selected\}/);
  assert.match(quiz, /disabled=\{!complete\}/);
  assert.match(quiz, /aria-live="polite"/);
  assert.match(quiz, /Reset quiz/);
  assert.match(notes, /## Theory & equations/);
  assert.match(notes, /## Reference values/);
  assert.match(notes, /## Selected moments in space history/);
  assert.match(notes, /A note on evidence/);
});
