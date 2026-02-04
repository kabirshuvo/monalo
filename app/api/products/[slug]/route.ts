import { NextResponse, type NextRequest } from "next/server";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  return NextResponse.json({ ok: true, slug });
}
