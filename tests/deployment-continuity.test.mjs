import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("the canonical website link stays stable and deployment identity is verifiable", async () => {
  const readme = await read("README.md");
  const route = await read("app/api/deployment-info/route.ts");
  const workflow = await read(".github/workflows/production-smoke.yml");

  assert.ok(readme.includes("https://orbit-and-origin-international-scie.vercel.app/"));
  assert.ok(readme.includes("The address stays the same"));
  assert.ok(readme.includes("exact commit that was just tested"));

  assert.match(route, /VERCEL_ENV/);
  assert.match(route, /VERCEL_GIT_COMMIT_REF/);
  assert.match(route, /VERCEL_GIT_COMMIT_SHA/);
  assert.match(route, /VERCEL_PROJECT_PRODUCTION_URL/);
  assert.match(route, /Cache-Control/);
  assert.doesNotMatch(route, /VERCEL_TOKEN|SUPABASE_SERVICE_ROLE_KEY|RESEND_API_KEY/);

  assert.match(workflow, /workflow_run:/);
  assert.match(workflow, /workflows: \["Next\.js CI"\]/);
  assert.match(workflow, /branches: \[main\]/);
  assert.match(workflow, /\/api\/deployment-info/);
  assert.match(workflow, /EXPECTED_SHA/);
  assert.match(workflow, /info\.commitSha/);
  assert.match(workflow, /info\.branch/);
});

