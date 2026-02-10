import { NextResponse } from "next/server";
import { z } from "zod";
import prisma from "app/lib/prisma";
import { requireAdmin } from "app/lib/auth";

const productSchema = z.object({
  title: z.string().min(1),
  slug: z.string().min(1),
  description: z.string().optional().nullable(),
  priceCents: z.number().int().positive(),
  currency: z.string().min(1),
  published: z.boolean().default(false),
});

export async function GET() {
  try {
    await requireAdmin();

    const products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ ok: true, data: products });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Forbidden";
    return NextResponse.json({ ok: false, error: message }, { status: 403 });
  }
}

export async function POST(req: Request) {
  try {
    await requireAdmin();

    const body = await req.json();
    const parsed = productSchema.safeParse({
      title: typeof body.title === "string" ? body.title.trim() : "",
      slug: typeof body.slug === "string" ? body.slug.trim() : "",
      description:
        typeof body.description === "string" ? body.description.trim() : null,
      priceCents: Number(body.priceCents),
      currency: typeof body.currency === "string" ? body.currency.trim() : "",
      published: Boolean(body.published),
    });

    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: "Invalid product data" },
        { status: 400 }
      );
    }

    const product = await prisma.product.create({
      data: {
        name: parsed.data.title,
        slug: parsed.data.slug,
        description: parsed.data.description ?? null,
        priceCents: parsed.data.priceCents,
        currency: parsed.data.currency.toLowerCase(),
        metadata: { published: parsed.data.published },
      },
    });

    return NextResponse.json({ ok: true, data: product }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Request failed";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
