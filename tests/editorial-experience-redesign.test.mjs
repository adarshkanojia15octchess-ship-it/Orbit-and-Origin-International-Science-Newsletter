import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (file) => readFile(new URL("../" + file, import.meta.url), "utf8");

test("homepage plays only the muted middle half as a clean native background", async () => {
  const hero = await read("components/home-cinematic-hero.tsx");
  const layout = await read("app/layout.tsx");
  const css = await read("app/globals.css");
  assert.ok(hero.includes("<video"));
  assert.ok(hero.includes("autoPlay"));
  assert.ok(hero.includes("muted"));
  assert.ok(hero.includes("playsInline"));
  assert.ok(hero.includes('src="/videos/hubble-homepage.mp4"'));
  assert.ok(hero.includes("controls={false}"));
  assert.ok(hero.includes("disablePictureInPicture"));
  assert.ok(hero.includes("disableRemotePlayback"));
  assert.ok(hero.includes("video.duration * 0.25"));
  assert.ok(hero.includes("video.duration * 0.75"));
  assert.ok(hero.includes("keepMiddleSegmentLooping"));
  assert.ok(hero.includes("prefers-reduced-motion: reduce"));
  assert.ok(hero.includes("document.visibilityState"));
  assert.match(hero, /<video[\s\S]*?muted[\s\S]*?controls=\{false\}/);
  assert.doesNotMatch(hero, /<video[^>]*\sloop(?:\s|>|=)/i);
  assert.doesNotMatch(hero, /youtube|iframe|<audio|<track/i);
  assert.match(css, /\.home-hero-media\s*\{[^}]*pointer-events:\s*none/);
  assert.match(css, /\.home-hero-video\s*\{[^}]*object-fit:\s*cover[^}]*pointer-events:\s*none/);
  assert.match(css, /\.home-hero-media\s*\{[^}]*z-index:\s*0/);
  assert.ok(layout.includes("footer-hubble-credit"));
  assert.ok(layout.includes("The Hubble Space Telescope: Three Decades of Discovery"));
  assert.ok(layout.includes("NASA, ESA, D. Player, J. DePasquale, and M. Carruthers (STScI)"));
  assert.doesNotMatch(hero, /home-hero-media-credit|home-hero-silent-mark|SILENT FILM/i);
});

test("uploaded homepage film exists as a committed MP4 asset", async () => {
  const video = await readFile(new URL("../public/videos/hubble-homepage.mp4", import.meta.url));
  assert.equal(video.toString("ascii", 4, 8), "ftyp", "homepage media must be an MP4 container");
  assert.equal(video.byteLength, 25_820_856, "the uploaded master asset should be preserved unchanged");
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

test("Tapestry of Worlds is a book-led, NASA-sourced visual journey with a responsive collage", async () => {
  const page = await read("app/departments/[slug]/page.tsx");
  const css = await read("app/departments/[slug]/tapestry-premium.module.css");
  assert.match(page, /const bookCover = ["']\/images\/tapestry-of-worlds-cover\.webp["']/);
  assert.match(page, /<img src=\{bookCover\} alt=/);
  assert.match(page, /function TapestryOpening/);
  assert.match(page, /function TapestryJourney/);
  assert.match(page, /function TapestryGallery/);
  assert.match(page, /TapestryGallery items=\{departmentImages\.slice\(4\)\}/);
  assert.match(page, /tapestryOpeningFrames/);
  assert.match(page, /tapestryDeepFrames/);
  assert.match(page, /Adarsh Kanojia/);
  assert.match(page, /Rishi K\. Pal/);
  assert.match(page, /not affiliated with NASA/);
  assert.match(css, /\.collage\s*\{/);
  assert.match(css, /\.bookFeature\s*\{/);
  assert.match(css, /\.journeyGrid\s*\{/);
  assert.match(css, /@media\(max-width:620px\)/);
  assert.match(css, /@media\(prefers-reduced-motion:\s*reduce\)/);
  assert.match(css, /object-fit:\s*contain/);
  const nasaImages = await read("lib/science/nasa-images.ts");
  assert.match(nasaImages, /function safeNasaAssetUrl/);
  assert.ok(nasaImages.includes('parsed.hostname !== "images-assets.nasa.gov"'));
  assert.ok(nasaImages.includes('parsed.protocol === "http:"'));
  assert.ok(nasaImages.includes('parsed.protocol = "https:"'));
  assert.ok(nasaImages.includes('for (const rendition of ["large", "orig", "medium", "small"])'));
  assert.ok(nasaImages.includes('for (const candidate of values)'));
  assert.ok(nasaImages.includes('if (safe) return safe'));
  assert.match(nasaImages, /AbortSignal\.any\(\[signal, AbortSignal\.timeout\(8000\)\]\)/);
  assert.match(nasaImages, /return safeNasaAssetUrl\(fallback\)/);
  assert.doesNotMatch(nasaImages, /if \(signal\?\.aborted\) return null/);
  assert.ok(page.includes('query: "SMACS 0723"'));
  assert.ok(page.includes("TAPESTRY_IMAGE_DEADLINE_MS = 4500"));
  assert.ok(page.includes("controller.abort"));
  assert.ok(page.includes("searchNasaImage(query, controller.signal)"));

});

test("Frontier Tech and the Universal Record have distinct visual editorial modules", async () => {
  const page = await read("app/departments/[slug]/page.tsx");
  const css = await read("app/globals.css");
  assert.match(page, /FrontierGallery items=\{departmentImages\}/);
  assert.match(page, /UniversalRecordMethod/);
  assert.match(css, /\.oo-dept-frontier-card figure img/);
  assert.match(css, /\.oo-dept-record-method-grid/);
});

test("Sky Explorer uses NASA archive photography in its cosmic-neighbourhood sequence", async () => {
  const page = await read("app/sky-explorer/page.tsx");
  const client = await read("app/sky-explorer/sky-explorer-client.tsx");
  const css = await read("app/globals.css");
  assert.match(page, /searchNasaImage/);
  assert.match(page, /neighbourhoodImages/);
  assert.match(client, /neighbourhoodImages\[0\]/);
  assert.match(client, /neighbourhoodImages\[3\]/);
  assert.match(client, /oo-sky-neighbourhood-image/);
  assert.match(css, /\.oo-sky-data-grid article/);
  assert.match(css, /\.oo-sky-viewer-frame iframe/);
});

test("Science Observatory ends with five source-linked cosmic facts across increasing levels", async () => {
  const page = await read("app/observatory/page.tsx");
  const facts = await read("app/observatory/daily-cosmic-facts.tsx");
  const css = await read("app/globals.css");
  assert.match(page, /DailyCosmicFacts/);
  assert.match(page, /export const dynamic = ["']force-dynamic["']/);
  assert.match(facts, /const levels: Level\[\] = \[/);
  assert.match(facts, /Foundation/);
  assert.match(facts, /Core idea/);
  assert.match(facts, /Intermediate/);
  assert.match(facts, /Advanced/);
  assert.match(facts, /Research frontier/);
  assert.match(facts, /Asia\/Kolkata/);
  assert.match(facts, /sourceUrl:/);
  assert.match(facts, /searchNasaImage/);
  assert.match(css, /\.oo-daily-cosmos-grid/);
  assert.match(css, /\.oo-daily-fact-equation/);
});

test("Founder portrait remains the established local asset", async () => {
  const about = await read("app/about/page.tsx");
  assert.match(about, /src=["']\/images\/founder-portrait\.png["']/);
});
