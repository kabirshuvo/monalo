import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    { ok: false, error: "Admin endpoint not implemented" },
    { status: 501 }
  );
}

export async function POST() {
  return NextResponse.json(
    { ok: false, error: "Admin endpoint not implemented" },
    { status: 501 }
  );
}
