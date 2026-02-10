import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import prisma from "app/lib/prisma";
import { requireAdmin } from "app/lib/auth";

const productUpdateSchema = z.object({
  title: z.string().min(1).optional(),
  slug: z.string().min(1).optional(),
  description: z.string().optional().nullable(),
  priceCents: z.number().int().positive().optional(),
  currency: z.string().min(1).optional(),
  published: z.boolean().optional(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ productId: string }> }
) {
  try {
    await requireAdmin();

    const { productId } = await context.params;

    const body = await req.json();
    const parsed = productUpdateSchema.safeParse({
      title: typeof body.title === "string" ? body.title.trim() : undefined,
      slug: typeof body.slug === "string" ? body.slug.trim() : undefined,
      description:
        typeof body.description === "string" ? body.description.trim() : undefined,
      priceCents:
        typeof body.priceCents === "number" ? body.priceCents : undefined,
      currency: typeof body.currency === "string" ? body.currency.trim() : undefined,
      published: typeof body.published === "boolean" ? body.published : undefined,
    });

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid product update" },
        { status: 400 }
      );
    }

    const updateData: {
      name?: string;
      slug?: string;
      description?: string | null;
      priceCents?: number;
      currency?: string;
      metadata?: { published?: boolean };
    } = {};

    if (parsed.data.title) {
      updateData.name = parsed.data.title;
    }

    if (parsed.data.slug) {
      updateData.slug = parsed.data.slug;
    }

    if (parsed.data.description !== undefined) {
      updateData.description = parsed.data.description ?? null;
    }

    if (parsed.data.priceCents !== undefined) {
      updateData.priceCents = parsed.data.priceCents;
    }

    if (parsed.data.currency) {
      updateData.currency = parsed.data.currency.toLowerCase();
    }

    if (parsed.data.published !== undefined) {
      updateData.metadata = { published: parsed.data.published };
    }

    const product = await prisma.product.update({
      where: { id: productId },
      data: updateData,
    });

    return NextResponse.json({ ok: true, data: product });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Request failed";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
