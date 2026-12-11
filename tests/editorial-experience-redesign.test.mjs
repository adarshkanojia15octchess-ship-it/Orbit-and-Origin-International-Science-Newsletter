import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (file) => readFile(new URL("../" + file, import.meta.url), "utf8");

test("homepage embeds the official Hubble montage silently with resilient playback", async () => {
  const hero = await read("components/home-cinematic-hero.tsx");
  const heroCss = await read("app/globals.css");
  assert.match(hero, /<iframe[\s\S]*?home-hero-youtube-frame/);
  assert.match(hero, /youtube-nocookie\.com\/embed\/);
  assert.match(hero, /autoplay=1&mute=1&controls=0&loop=1/);
  assert.match(hero, /cc_load_policy=0/);
  assert.match(hero, /start=26&end=79&vq=hd1080/);
  assert.match(heroCss, /\.home-hero-youtube-wrap\s*\{[^}]*pointer-events:\s*none/);
  assert.match(hero, /prefers-reduced-motion:\s*reduce/);
  assert.match(hero, /document\.visibilityState/);
  assert.match(hero, /pauseVideo/);
  assert.doesNotMatch(hero, /<video|<audio|captions|subtitles/i);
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
  assert.match(css, /@media\(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.home-hero-youtube-wrap\s*\{\s*display:\s*none/);
});

test("Hubble film stays caption-free in the hero and credits are placed in the site footer", async () => {
  const hero = await read("components/home-cinematic-hero.tsx");
  const layout = await read("app/layout.tsx");
  assert.doesNotMatch(hero, /home-hero-media-credit|home-hero-silent-mark|STScI|NASA, ESA/);
  assert.match(layout, /footer-hubble-credit/);
  assert.match(layout, /The Hubble Space Telescope: Three Decades of Discovery/);
  assert.match(layout, /NASA, ESA, D\\. Player, J\\. DePasquale, and M\\. Carruthers \\(STScI\\)/);
});
