import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

const read = (file) => readFile(resolve(process.cwd(), file), "utf8");

test("issue records support regular and special editions with a safe regular default", async () => {
  const [types, actions, migration] = await Promise.all([
    read("lib/types.ts"),
    read("app/admin/actions.ts"),
    read("supabase/migrations/008_special_issue_edition_type.sql"),
  ]);
  assert.match(types, /edition_type:\s*"standard"\s*\|\s*"special"/);
  assert.match(actions, /edition_type: z\.enum\(\["standard", "special"\]\)\.default\("standard"\)/);
  assert.match(migration, /add column if not exists edition_type text not null default 'standard'/);
  assert.match(migration, /check \(edition_type in \('standard', 'special'\)\)/);
});

test("public issue libraries keep regular and special editions separate", async () => {
  const [regularArchive, specialArchive, homepage] = await Promise.all([
    read("app/issues/page.tsx"),
    read("app/special-issues/page.tsx"),
    read("app/page.tsx"),
  ]);
  assert.match(regularArchive, /\.eq\("edition_type",\s*"standard"\)/);
  assert.match(specialArchive, /\.eq\("edition_type",\s*"special"\)/);
  assert.match(homepage, /\.eq\("edition_type",\s*"standard"\)/);
});

test("Special Issues uses credited ESA/Webb imagery and a reduced-motion fallback", async () => {
  const [page, styles] = await Promise.all([
    read("app/special-issues/page.tsx"),
    read("app/globals.css"),
  ]);
  assert.match(page, /cdn\.esawebb\.org/);
  assert.match(page, /esawebb\.org\/images\/weic2205a/);
  assert.match(page, /NASA, ESA, CSA, STScI/);
  assert.match(styles, /@media\(prefers-reduced-motion:reduce\)[\s\S]*?\.oo-special-v2-image>img/);
});
