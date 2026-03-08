import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "app/lib/prisma";
import { requireAdmin } from "app/lib/auth";

const updateSchema = z.object({
  title: z.string().min(1).optional(),
  slug: z.string().min(1).optional(),
  content: z.string().optional().nullable(),
  published: z.boolean().optional(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ postId: string }> }
) {
  try {
    await requireAdmin();

    const { postId } = await context.params;

    const body = await req.json();
    const parsed = updateSchema.safeParse({
      title: typeof body.title === "string" ? body.title.trim() : undefined,
      slug:
        typeof body.slug === "string"
          ? body.slug.trim().toLowerCase().replace(/\s+/g, "-")
          : undefined,
      content: typeof body.content === "string" ? body.content.trim() : undefined,
      published: typeof body.published === "boolean" ? body.published : undefined,
    });

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid update data" },
        { status: 400 }
      );
    }

    const updateData: {
      title?: string;
      slug?: string;
      content?: string | null;
      published?: boolean;
    } = {};

    if (parsed.data.title !== undefined) updateData.title = parsed.data.title;
    if (parsed.data.slug !== undefined) updateData.slug = parsed.data.slug;
    if (parsed.data.content !== undefined) updateData.content = parsed.data.content ?? null;
    if (parsed.data.published !== undefined) updateData.published = parsed.data.published;

    const post = await prisma.blogPost.update({
      where: { id: postId },
      data: updateData,
    });

    return NextResponse.json({ ok: true, data: post });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Request failed";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ postId: string }> }
) {
  try {
    await requireAdmin();

    const { postId } = await context.params;

    await prisma.blogPost.delete({
      where: { id: postId },
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Request failed";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
