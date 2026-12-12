import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

const NO_STORE_HEADERS = {
  "Cache-Control": "private, no-store, max-age=0",
  "Referrer-Policy": "no-referrer",
};

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const mode = requestUrl.searchParams.get("mode");
  const go = (path: string) => NextResponse.redirect(
    new URL(path, requestUrl.origin),
    { headers: NO_STORE_HEADERS },
  );

  // Never treat an absent or unknown callback mode as publisher authentication.
  if (mode !== "reader" && mode !== "admin") {
    return go("/account?error=oauth");
  }

  if (!code) {
    return go(mode === "reader" ? "/account?error=oauth" : "/admin/login?error=oauth");
  }

  const supabase = await createClient();
  const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);
  if (exchangeError) {
    return go(mode === "reader" ? "/account?error=oauth" : "/admin/login?error=oauth");
  }

  // getUser() validates the session with the Auth server; never authorize from
  // user-editable metadata or from the OAuth provider response alone.
  const { data, error: userError } = await supabase.auth.getUser();
  if (userError || !data.user) {
    await supabase.auth.signOut();
    return go(mode === "reader" ? "/account?error=oauth" : "/admin/login?error=oauth");
  }

  if (mode === "reader") {
    // Reader OAuth creates/authenticates a normal reader session only.
    // It never assigns admin claims or newsletter consent.
    return go("/issues");
  }

  const allowedEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const authorised = Boolean(
    data.user.app_metadata?.role === "admin" &&
    allowedEmail &&
    data.user.email?.toLowerCase() === allowedEmail
  );

  if (!authorised) {
    await supabase.auth.signOut();
    return go("/issues");
  }

  return go("/founder/portal");
}
