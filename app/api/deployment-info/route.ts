import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

/**
 * Public, read-only release metadata used by the production smoke check.
 * Only non-secret deployment identity fields are returned.
 */
export async function GET() {
  return NextResponse.json(
    {
      environment: process.env.VERCEL_ENV ?? "development",
      branch: process.env.VERCEL_GIT_COMMIT_REF ?? null,
      commitSha: process.env.VERCEL_GIT_COMMIT_SHA ?? null,
      productionUrl: process.env.VERCEL_PROJECT_PRODUCTION_URL ?? null,
    },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
        "X-Content-Type-Options": "nosniff",
      },
    },
  );
}
