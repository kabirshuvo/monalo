import { NextResponse } from "next/server";
import { validateEnv } from "app/lib/env";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  const env = validateEnv();

  const body = {
    status: "ok",
    timestamp: new Date().toISOString(),
    env: env.ok ? "ready" : "incomplete",
    ...(env.missing.length > 0 && { missingEnv: env.missing }),
  };

  const status = env.ok ? 200 : 503;
  return NextResponse.json(body, { status });
}
