import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (file) => readFile(new URL("../" + file, import.meta.url), "utf8");

test("homepage video is a clean native silent background, with no player chrome", async () => {
  const hero = await read("components/home-cinematic-hero.tsx");
  const layout = await read("app/layout.tsx");
  const css = await read("app/globals.css");
  assert.ok(hero.includes("<video"));
  assert.ok(hero.includes("autoPlay"));
  assert.ok(hero.includes("muted"));
  assert.ok(hero.includes("loop"));
  assert.ok(hero.includes("playsInline"));
  assert.ok(hero.includes('src="/videos/hubble-homepage.mp4"'));
  assert.ok(hero.includes("controls={false}"));
  assert.ok(hero.includes("prefers-reduced-motion: reduce"));
  assert.ok(hero.includes("document.visibilityState"));
  assert.match(css, /\.home-hero-video\s*\{[^}]*object-fit:\s*cover/);
  assert.match(css, /\.home-hero-video\s*\{[^}]*pointer-events:\s*none/);
  assert.ok(css.includes(".home-hero-video { display:none!important; }"));
  assert.doesNotMatch(hero, /youtube|iframe|<audio|<track/i);
  assert.ok(layout.includes("footer-hubble-credit"));
  assert.ok(layout.includes("The Hubble Space Telescope: Three Decades of Discovery"));
  assert.ok(layout.includes("NASA, ESA, D. Player, J. DePasquale, and M. Carruthers (STScI)"));
  assert.doesNotMatch(hero, /home-hero-media-credit|home-hero-silent-mark|SILENT FILM/i);
});

test("Hubble fallback is local, shared by the video poster and CSS, and present as a valid WebP", async () => {
  const hero = await read("components/home-cinematic-hero.tsx");
  const css = await read("app/globals.css");
  const poster = "/images/hubble-homepage-poster.webp";
  assert.ok(hero.includes('poster="' + poster + '"'));

  const mediaRules = css.split(".home-hero-media").slice(1)
    .map((part) => part.slice(0, part.indexOf("}") + 1));
  assert.ok(mediaRules.length >= 2, "homepage needs base and active background rules");
  assert.ok(mediaRules.every((rule) => rule.includes('url("' + poster + '")')),
    "every .home-hero-media rule must use the same local fallback poster");

  assert.ok(!hero.includes("www.esa.int"));
  assert.ok(!hero.includes("images-assets.nasa.gov"));
  assert.ok(!css.includes("www.esa.int"));
  assert.ok(!css.includes("i.ytimg.com"));
  assert.ok(!css.includes("home-hero-youtube-wrap"));
  assert.ok(!css.includes("home-hero-youtube-frame"));

  const still = await readFile(new URL("../public/images/hubble-homepage-poster.webp", import.meta.url));
  assert.equal(still.toString("ascii", 0, 4), "RIFF");
  assert.equal(still.toString("ascii", 8, 12), "WEBP");
  assert.ok(still.byteLength > 1000);
  assert.ok(hero.includes("controls={false}"));
});

test("homepage replaces animated source and orbit decorations with credited photography", async () => {
  const home = await read("app/page.tsx");
  const css = await read("app/globals.css");
  assert.match(home, /oo-home-photo-essay/);
  assert.match(home, /Grow through discovery/);
  assert.match(home, /NASA Image and Video Library/);
  assert.doesNotMatch(home, /SourceOrbitStrip|oo-home-prologue-orbit|oo-home-book-orbit/);
  assert.match(css, /\.oo-home-photo-essay-grid/);
  assert.match(css, /\.oo-home-book-backdrop/);
});

test("About presents a photo-led story and removes the floating network illustration", async () => {
  const about = await read("app/about/page.tsx");
  const css = await read("app/globals.css");
  assert.match(about, /oo-about-photo-story/);
  assert.match(about, /observe, question, study, improve and try again/i);
  assert.match(about, /founder-portrait\.png/);
  assert.doesNotMatch(about, /oo-about-network|oo-network-node|oo-about-cosmos-art/);
  assert.match(css, /\.oo-about-photo-grid/);
});

test("department pages have separate editorial identities and retain institutional source desks", async () => {
  const page = await read("app/departments/[slug]/page.tsx");
  assert.match(page, /oo-dept-statement/);
  assert.match(page, /oo-dept-highlights/);
  assert.match(page, /FrontierGallery/);
  assert.match(page, /UniversalRecordFeature/);
  assert.match(page, /TapestryBookFeature/);
  assert.match(page, /DepartmentKnowledgeDesk/);
  assert.doesNotMatch(page, /from\s+["']@\/lib\/supabase\/server["']|\.from\(["']articles["']\)/);
});

test("public Articles archive is removed from navigation and redirects to the issue reading room", async () => {
  const layout = await read("app/layout.tsx");
  const home = await read("app/page.tsx");
  const about = await read("app/about/page.tsx");
  const archive = await read("app/articles/page.tsx");
  assert.doesNotMatch(layout, /\["Articles",\s*["']\/articles["']\]/);
  assert.doesNotMatch(home, /href=["']\/articles/);
  assert.doesNotMatch(about, /href=["']\/articles/);
  assert.match(archive, /redirect\(["']\/issues["']\)/);
});

test("Cosmic Frame has a distinct editorial masthead and preserves NASA provenance", async () => {
  const client = await read("app/observatory/observatory-client.tsx");
  const css = await read("app/globals.css");
  assert.match(client, /oo-cosmic-editorial-masthead/);
  assert.match(client, /IMAGE &amp; VIDEO LIBRARY/);
  assert.match(client, /NASA APOD/);
  assert.match(client, /Open original NASA media record/);
  assert.match(client, /copyright/);
  assert.match(css, /\.oo-cosmic-editorial-masthead/);
  assert.match(css, /\.oo-apod-metadata/);
  assert.match(css, /\.oo-cosmic-grid/);
});

test("new editorial experiences include mobile and reduced-motion treatments", async () => {
  const css = await read("app/globals.css");
  assert.match(css, /@media\(max-width:900px\)[\s\S]*?\.oo-about-editorial-hero/);
  assert.match(css, /@media\(max-width:620px\)[\s\S]*?\.oo-home-photo-essay-grid/);
  assert.match(css, /@media\(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.home-hero-video\s*\{\s*display:\s*none/);
});
