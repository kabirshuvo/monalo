import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import prisma from "app/lib/prisma";
import { formatCurrency } from "app/lib/format";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Art and crafts that support learning. Handmade, calm pieces — no pressure, no urgency. Purchases sustain the MonAlo platform.",
};

export default async function ShopPage() {
  let products: Array<{
    id: string;
    name: string;
    slug: string;
    description: string | null;
    imageUrl: string | null;
    priceCents: number;
    currency: string;
  }> = [];

  try {
    products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        slug: true,
        description: true,
        imageUrl: true,
        priceCents: true,
        currency: true,
      },
    });
  } catch {
    products = [];
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-12 sm:px-6 sm:py-16">
        <section className="space-y-4">
          <h1 className="text-3xl font-semibold">
            Art & crafts that support learning
          </h1>
          <p className="max-w-3xl text-slate-600">
            This small shop helps sustain MonAlo’s learning platform. Every
            piece is handmade, cultural, and calm — with no pressure or urgency.
          </p>
        </section>

        {products.length === 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>Nothing here yet</CardTitle>
              <CardDescription>
                This space is waiting for something wonderful.
              </CardDescription>
            </CardHeader>
          </Card>
        ) : (
          <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Link key={product.id} href={`/shop/${product.slug}`}>
                <Card className="h-full transition-shadow hover:shadow-md">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-t-xl bg-slate-100">
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-slate-400">
                        <span className="text-sm">No image</span>
                      </div>
                    )}
                  </div>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{product.name}</CardTitle>
                    <CardDescription className="line-clamp-2">
                      {product.description ?? "A handmade piece with care."}
                    </CardDescription>
                  </CardHeader>
                  <CardFooter className="flex items-center justify-between pt-0">
                    <span className="text-sm font-medium text-slate-900">
                      {formatCurrency(product.priceCents, product.currency)}
                    </span>
                    <span className="text-sm font-medium text-slate-600">
                      View details →
                    </span>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
