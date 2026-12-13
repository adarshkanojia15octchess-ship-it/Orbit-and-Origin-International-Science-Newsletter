import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL("../" + path, import.meta.url), "utf8");

test("reader Google OAuth is available to both new and returning readers", async () => {
  const page = await read("app/account/page.tsx");
  const actions = await read("app/account/actions.ts");
  assert.match(page, /oo-account-google-entry/);
  assert.match(page, /action=\{signInReaderWithGoogle\}/);
  assert.match(page, /create a new reader profile or sign in to an existing one/i);
  assert.match(actions, /provider:\s*"google"/);
  assert.match(actions, /mode=reader/);
  assert.match(actions, /select_account/);
  assert.match(actions, /signInWithOAuth/);
  assert.match(actions, /process\.env\.VERCEL_ENV === "preview"/);
  assert.match(actions, /process\.env\.VERCEL_URL/);
  assert.match(actions, /isValidVercelPreviewHost/);
  assert.match(actions, /return "https:\/\/" \+ previewHost/);
  assert.doesNotMatch(actions, /app_metadata|user_metadata|updateUser/);
});

test("reader auth does not grant publisher authorization", async () => {
  const callback = await read("app/auth/callback/route.ts");
  const layout = await read("app/layout.tsx");
  assert.match(callback, /mode !== "reader" && mode !== "admin"/);
  assert.match(callback, /exchangeCodeForSession\(code\)/);
  assert.match(callback, /supabase\.auth\.getUser\(\)/);
  assert.match(callback, /app_metadata\?\.role === "admin"/);
  assert.match(callback, /allowedEmail/);
  assert.doesNotMatch(callback, /user_metadata/);
  assert.match(callback, /Cache-Control.*no-store/);
  assert.match(layout, /user\.app_metadata\?\.role === "admin"/);
});

test("reader account still supports email sign-in, signup, sign-out and guest reading", async () => {
  const page = await read("app/account/page.tsx");
  const actions = await read("app/account/actions.ts");
  for (const action of ["signInReader","signUpReader","signOutReader","signInReaderWithGoogle"]) {
    assert.match(page, new RegExp("action=\\{" + action + "\\}"));
  }
  assert.match(actions, /signInWithPassword/);
  assert.match(actions, /auth\.signUp/);
  assert.match(actions, /auth\.signOut/);
  assert.match(page, /Continue reading as a guest/);
  assert.match(page, /Reader accounts cannot create, edit, schedule or publish articles or issues/);
});

test("newsletter subscription is separate from reader authentication and pre-fills a verified email", async () => {
  const page = await read("app/subscribe/page.tsx");
  const route = await read("app/api/subscribe/route.ts");
  assert.match(page, /export const dynamic = "force-dynamic"/);
  assert.match(page, /supabase\.auth\.getUser\(\)/);
  assert.match(page, /defaultValue=\{readerEmail\}/);
  assert.match(page, /Reader sign-in and email editions are separate/);
  assert.match(page, /confirmation email after you give consent/i);
  assert.match(page, /email editions begin only after you confirm the link/i);
  assert.doesNotMatch(page, /This form sends email only after you give consent/i);
  assert.match(page, /name="consent" value="yes" required/);
  assert.match(route, /consent:\s*z\.literal\("yes"\)/);
  assert.match(route, /subscription_status:\s*"pending"/);
  assert.match(route, /confirmationUrl/);
});

test("Google setup instructions specify the Supabase callback and avoid storing OAuth secrets", async () => {
  const docs = await read("docs/reader-google-auth-and-subscription-setup.md");
  assert.match(docs, /https:\/\/rxlobmugagxeavehytse\.supabase\.co\/auth\/v1\/callback/);
  assert.match(docs, /Authorized redirect URIs/);
  assert.match(docs, /Authentication → URL Configuration/);
  assert.match(docs, /Do not commit it/);
  assert.match(docs, /double opt-in/i);
  assert.match(docs, /ADMIN_EMAIL/);
  assert.match(docs, /VERCEL_ENV === "preview"|Vercel preview/);
  assert.match(docs, /VERCEL_URL/);
  assert.match(docs, /same browser origin/);
  assert.match(docs, /http:\/\/localhost:3000/);
});
