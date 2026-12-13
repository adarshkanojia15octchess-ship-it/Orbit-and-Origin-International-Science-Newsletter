import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("site header groups destinations and exposes an accessible mobile menu", async () => {
  const header = await read("components/site-header.tsx");
  assert.match(header, /usePathname/);
  assert.match(header, /aria-controls="site-navigation"/);
  assert.match(header, /aria-expanded=\{menuOpen\}/);
  assert.match(header, /aria-label=\{menuOpen \? "Close navigation" : "Open navigation"\}/);
  assert.match(header, /setMenuOpen\(\(open\) => !open\)/);
  assert.match(header, /<details className=\{"site-nav-group"/);
  assert.match(header, /aria-current=\{active \? "page" : undefined\}/);
  assert.match(header, /!isReader && \(/);
  assert.match(header, /Reader account/);
  assert.match(header, /event.key !== "Escape"/);
  assert.match(header, /details\[open\]/);
  assert.match(header, /group.open = false/);
  assert.match(header, /querySelector<HTMLButtonElement>\("\.site-menu-toggle"\)\?\.focus\(\)/);
});

test("role-based navigation stays restricted for readers and adds workspace only for admins", async () => {
  const layout = await read("app/layout.tsx");
  assert.match(layout, /isReader\s*\?\s*\[publicNavSections\[0\]\]/);
  assert.match(layout, /isAdmin\s*\?\s*\[/);
  assert.match(layout, /label: "Founder Workspace"/);
  assert.match(layout, /user\.app_metadata\?\.role === "admin"/);
  assert.match(layout, /configuredAdminEmail/);
  assert.match(layout, /<SiteHeader sections=\{navSections\} isReader=\{isReader\} isAdmin=\{isAdmin\} \/>/);
});

test("header styling adds grouped dropdowns, reduced-motion support and a mobile breakpoint", async () => {
  const css = await read("app/orbit-expansion.css");
  assert.match(css, /\.site-navigation\s*\{/);
  assert.match(css, /\.site-header \.site-navigation\s*\{/);
  assert.match(css, /\.site-header \.site-navigation\.is-open\s*\{display:flex\}/);
  assert.match(css, /:focus-visible/);
  assert.match(css, /\.site-nav-menu\s*\{/);
  assert.match(css, /\.site-menu-toggle\s*\{/);
  assert.match(css, /@media\(max-width:1120px\)/);
  assert.match(css, /@media\(max-width:640px\)/);
  assert.match(css, /backdrop-filter:blur\(18px\)/);
  assert.match(css, /@media\(prefers-reduced-motion:reduce\)/);
});
