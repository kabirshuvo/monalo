import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "app/lib/prisma";
import { requireAdmin } from "app/lib/auth";

const courseUpdateSchema = z.object({
  title: z.string().min(1).optional(),
  slug: z.string().min(1).optional(),
  summary: z.string().optional().nullable(),
  outcome: z.string().optional().nullable(),
  ageRange: z.string().optional().nullable(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ courseId: string }> }
) {
  try {
    await requireAdmin();

    const { courseId } = await context.params;

    const body = await req.json();
    const parsed = courseUpdateSchema.safeParse({
      title: typeof body.title === "string" ? body.title.trim() : undefined,
      slug: typeof body.slug === "string" ? body.slug.trim() : undefined,
      summary: typeof body.summary === "string" ? body.summary.trim() : undefined,
      outcome: typeof body.outcome === "string" ? body.outcome.trim() : undefined,
      ageRange: typeof body.ageRange === "string" ? body.ageRange.trim() : undefined,
    });

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid course update" },
        { status: 400 }
      );
    }

    const course = await prisma.course.update({
      where: { id: courseId },
      data: {
        title: parsed.data.title,
        slug: parsed.data.slug,
        summary: parsed.data.summary ?? undefined,
        outcome: parsed.data.outcome ?? undefined,
        ageRange: parsed.data.ageRange ?? undefined,
      },
    });

    return NextResponse.json({ ok: true, data: course });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Request failed";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
