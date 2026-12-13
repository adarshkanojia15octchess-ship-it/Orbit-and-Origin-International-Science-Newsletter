# Reader Google authentication and newsletter subscription setup

This release keeps two choices separate:

- **Reader authentication** creates or opens an ORBIT & ORIGIN reader profile.
- **Email subscription** requires the reader to submit the newsletter form, explicitly accept the consent checkbox, and confirm the one-use email link.

A Google sign-in must never silently subscribe a person to email editions.

## 1. Configure Google OAuth in Google Cloud

Create or use an OAuth 2.0 Client ID with application type **Web application**.

Add this exact Supabase callback URL to **Authorized redirect URIs**:

https://rxlobmugagxeavehytse.supabase.co/auth/v1/callback

Do not put the site's /auth/callback route in Google's Authorized redirect URI list. Google redirects to Supabase Auth; Supabase then redirects back to the app.

## 2. Enable Google in Supabase Auth

In the Supabase project dashboard:

1. Open **Authentication → Sign In / Providers → Google**.
2. Enable Google.
3. Paste the Google OAuth Client ID and Client Secret into the provider settings.
4. Save the provider configuration.

Keep the client secret in the Supabase dashboard. Do not commit it to this repository, add it to a public environment variable, or expose it to browser code.

## 3. Configure application redirect URLs

In **Authentication → URL Configuration**, set the production Site URL to the canonical production origin used by Vercel.

Add the app callback path to Supabase's allowed redirect URLs for each environment:

- Production: https://YOUR-PRODUCTION-DOMAIN/auth/callback
- Preview: https://orbit-and-origin-international-science-newsletter-*.vercel.app/auth/callback
- Local development: http://localhost:3000/auth/callback

The preview pattern above is limited to this Vercel project's generated deployment hosts. Keep it as narrow as your Supabase redirect allow-list supports; do not allow arbitrary external domains.

The reader auth server action selects the callback origin by deployment environment:
- On Vercel production, it uses NEXT_PUBLIC_SITE_URL (the canonical production origin).
- On Vercel preview, it uses the validated VERCEL_URL deployment host, so the OAuth callback returns to the same preview that initiated sign-in. The preview host must also match the Supabase allow-list.
- Locally, set NEXT_PUBLIC_SITE_URL=http://localhost:3000.

Set NEXT_PUBLIC_SITE_URL to the canonical production origin (scheme and host, without a route path) in the Vercel Production environment. Do not set it to production as a shared Preview override. Redeploy after changing environment variables.

The callback URL sent to Supabase includes /auth/callback?mode=reader; Google itself still redirects to the Supabase callback shown in section 1. The app must return to the same browser origin that initiated the PKCE flow.

## 4. Reader and administrator authorization model

- Reader Google OAuth uses /auth/callback?mode=reader and establishes a normal Supabase session.
- The callback exchanges the PKCE code and verifies the session with auth.getUser().
- A reader session does not set, edit, or infer administrator privileges.
- Founder Workspace authorization requires the trusted app_metadata.role === "admin" claim and an exact match to the server-side ADMIN_EMAIL.
- Do not use user_metadata for permissions; users can edit their own user metadata.
- Unknown callback modes fail closed.

The public publication remains readable without a reader account.

## 5. Newsletter consent and double opt-in

Reader sign-in and newsletter subscription are independent. The subscribe page may prefill a verified signed-in reader's email address, but:

1. The reader must still submit the newsletter form.
2. The required consent checkbox must be checked.
3. The API validates that consent on the server.
4. The subscription remains pending until the reader follows the confirmation email link.

Changing or signing into a reader account does not change newsletter status. Unsubscribe remains available through the existing unsubscribe flow.

## 6. Verification checklist

- [ ] Google provider is enabled in Supabase with the correct Google Client ID and Secret.
- [ ] Google Cloud contains the Supabase callback URI shown above.
- [ ] Supabase redirect allow-list contains production and required preview app callback URLs.
- [ ] A new Google account can complete reader sign-in.
- [ ] An existing Google reader can sign in again.
- [ ] Reader sign-in never grants Founder Workspace access.
- [ ] An email address appears prefilled on Subscribe for a signed-in reader.
- [ ] Newsletter consent remains unchecked by default.
- [ ] Newsletter subscription only becomes active after the confirmation link is used.
