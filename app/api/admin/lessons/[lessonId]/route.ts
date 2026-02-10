import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "app/lib/prisma";
import { requireAdmin } from "app/lib/auth";

const lessonUpdateSchema = z.object({
  title: z.string().min(1).optional(),
  slug: z.string().min(1).optional(),
  content: z.string().optional().nullable(),
  sortOrder: z.number().int().nonnegative().optional(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ lessonId: string }> }
) {
  try {
    await requireAdmin();

    const { lessonId } = await context.params;

    const body = await req.json();
    const parsed = lessonUpdateSchema.safeParse({
      title: typeof body.title === "string" ? body.title.trim() : undefined,
      slug: typeof body.slug === "string" ? body.slug.trim() : undefined,
      content: typeof body.content === "string" ? body.content.trim() : undefined,
      sortOrder:
        typeof body.sortOrder === "number" ? body.sortOrder : undefined,
    });

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid lesson update" },
        { status: 400 }
      );
    }

    const lesson = await prisma.lesson.update({
      where: { id: lessonId },
      data: {
        title: parsed.data.title,
        slug: parsed.data.slug,
        content: parsed.data.content ?? undefined,
        sortOrder: parsed.data.sortOrder,
      },
    });

    return NextResponse.json({ ok: true, data: lesson });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Request failed";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
