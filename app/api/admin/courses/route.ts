import { NextResponse } from "next/server";
import { z } from "zod";
import prisma from "app/lib/prisma";
import { requireAdmin } from "app/lib/auth";

const courseSchema = z.object({
  productId: z.string().min(1),
  title: z.string().min(1),
  slug: z.string().min(1),
  summary: z.string().optional().nullable(),
  outcome: z.string().optional().nullable(),
  ageRange: z.string().optional().nullable(),
});

export async function GET() {
  try {
    await requireAdmin();

    const courses = await prisma.course.findMany({
      orderBy: { createdAt: "desc" },
      include: { product: true },
    });

    return NextResponse.json({ ok: true, data: courses });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Forbidden";
    return NextResponse.json({ ok: false, error: message }, { status: 403 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();

    const body = await req.json();
    const parsed = courseSchema.safeParse({
      productId: typeof body.productId === "string" ? body.productId.trim() : "",
      title: typeof body.title === "string" ? body.title.trim() : "",
      slug: typeof body.slug === "string" ? body.slug.trim() : "",
      summary: typeof body.summary === "string" ? body.summary.trim() : null,
      outcome: typeof body.outcome === "string" ? body.outcome.trim() : null,
      ageRange: typeof body.ageRange === "string" ? body.ageRange.trim() : null,
    });

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid course data" },
        { status: 400 }
      );
    }

    const course = await prisma.course.create({
      data: {
        productId: parsed.data.productId,
        title: parsed.data.title,
        slug: parsed.data.slug,
        summary: parsed.data.summary ?? null,
        outcome: parsed.data.outcome ?? null,
        ageRange: parsed.data.ageRange ?? null,
      },
    });

    return NextResponse.json({ ok: true, data: course }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Request failed";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
