import { NextResponse } from "next/server";
import { z } from "zod";
import prisma from "app/lib/prisma";
import { requireAdmin } from "app/lib/auth";

const createSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required"),
  content: z.string().optional().nullable(),
  published: z.boolean().default(false),
});

export async function GET() {
  try {
    await requireAdmin();

    const posts = await prisma.blogPost.findMany({
      orderBy: { createdAt: "desc" },
      include: { author: { select: { name: true, email: true } } },
    });

    return NextResponse.json({ ok: true, data: posts });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Forbidden";
    return NextResponse.json({ ok: false, error: message }, { status: 403 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await requireAdmin();

    const body = await req.json();
    const parsed = createSchema.safeParse({
      title: typeof body.title === "string" ? body.title.trim() : "",
      slug: typeof body.slug === "string" ? body.slug.trim().toLowerCase().replace(/\s+/g, "-") : "",
      content: typeof body.content === "string" ? body.content.trim() : null,
      published: Boolean(body.published),
    });

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid data" },
        { status: 400 }
      );
    }

    const post = await prisma.blogPost.create({
      data: {
        title: parsed.data.title,
        slug: parsed.data.slug,
        content: parsed.data.content ?? null,
        published: parsed.data.published,
        authorId: session.user?.id ?? null,
      },
    });

    return NextResponse.json({ ok: true, data: post }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Request failed";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
