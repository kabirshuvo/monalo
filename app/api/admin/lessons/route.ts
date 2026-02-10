import { NextResponse } from "next/server";
import { z } from "zod";
import prisma from "app/lib/prisma";
import { requireAdmin } from "app/lib/auth";

const lessonSchema = z.object({
  courseId: z.string().min(1),
  title: z.string().min(1),
  slug: z.string().min(1),
  content: z.string().optional().nullable(),
  sortOrder: z.number().int().nonnegative().default(0),
});

export async function GET() {
  try {
    await requireAdmin();

    const lessons = await prisma.lesson.findMany({
      orderBy: [{ courseId: "asc" }, { sortOrder: "asc" }],
      include: { course: true },
    });

    return NextResponse.json({ ok: true, data: lessons });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Forbidden";
    return NextResponse.json({ ok: false, error: message }, { status: 403 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();

    const body = await req.json();
    const parsed = lessonSchema.safeParse({
      courseId: typeof body.courseId === "string" ? body.courseId.trim() : "",
      title: typeof body.title === "string" ? body.title.trim() : "",
      slug: typeof body.slug === "string" ? body.slug.trim() : "",
      content: typeof body.content === "string" ? body.content.trim() : null,
      sortOrder: Number(body.sortOrder ?? 0),
    });

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid lesson data" },
        { status: 400 }
      );
    }

    const lesson = await prisma.lesson.create({
      data: {
        courseId: parsed.data.courseId,
        title: parsed.data.title,
        slug: parsed.data.slug,
        content: parsed.data.content ?? null,
        sortOrder: parsed.data.sortOrder,
      },
    });

    return NextResponse.json({ ok: true, data: lesson }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Request failed";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
