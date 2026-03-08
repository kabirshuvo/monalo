import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import prisma from "app/lib/prisma";
import { formatCurrency } from "app/lib/format";
import PurchaseButton from "@/components/PurchaseButton";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type PageProps = {
  params: { slug: string };
};

const fallbackProducts = [
  {
    slug: "quiet-clay-bowl",
    name: "Quiet clay bowl",
    priceCents: 3200,
    currency: "usd",
    description:
      "Hand-formed with soft glazing, made in small batches for calm spaces.",
    metadata: {
      maker: "MonAlo studio",
      materials: "Clay, soft glaze",
      origin: "Handmade in small batches",
      size: "Small, display-friendly",
    },
  },
  {
    slug: "story-stitch-pouch",
    name: "Story stitch pouch",
    priceCents: 2400,
    currency: "usd",
    description:
      "Simple stitching inspired by family stories and cultural patterns.",
    metadata: {
      maker: "MonAlo studio",
      materials: "Cotton, soft thread",
      origin: "Hand-stitched with care",
      size: "Pocket-sized",
    },
  },
  {
    slug: "ink-leaf-print",
    name: "Ink & leaf print",
    priceCents: 1800,
    currency: "usd",
    description: "Nature-based print for quiet, reflective corners.",
    metadata: {
      maker: "MonAlo studio",
      materials: "Paper, natural ink",
      origin: "Printed in small runs",
      size: "A5",
    },
  },
  {
    slug: "woven-mini-mat",
    name: "Woven mini mat",
    priceCents: 2800,
    currency: "usd",
    description: "Warm textures with gentle colors for daily rituals.",
    metadata: {
      maker: "MonAlo studio",
      materials: "Natural fibers",
      origin: "Woven by hand",
      size: "Small tabletop",
    },
  },
  {
    slug: "paper-collage-set",
    name: "Paper collage set",
    priceCents: 2200,
    currency: "usd",
    description: "Recycled paper pieces for calm, mindful making.",
    metadata: {
      maker: "MonAlo studio",
      materials: "Recycled paper, soft pigments",
      origin: "Prepared with care",
      size: "Set of small pieces",
    },
  },
  {
    slug: "hand-painted-tile",
    name: "Hand-painted tile",
    priceCents: 3000,
    currency: "usd",
    description: "A small piece of culture and care for learning spaces.",
    metadata: {
      maker: "MonAlo studio",
      materials: "Ceramic, gentle pigments",
      origin: "Painted by hand",
      size: "Small display tile",
    },
  },
];

export default async function ProductDetailPage({ params }: PageProps) {
  let product = null as
    | {
        id?: string;
        name: string;
        slug: string;
        description: string | null;
        imageUrl?: string | null;
        priceCents: number;
        currency: string;
        metadata: unknown;
      }
    | null;

  try {
    product = await prisma.product.findUnique({
      where: { slug: params.slug },
    });
  } catch {
    product = null;
  }

  const fromDb = !!product;
  if (!product) {
    product = fallbackProducts.find((item) => item.slug === params.slug) ?? null;
  }
  // Fallback items don't have id; only DB products can be purchased
  const canPurchase = fromDb && product && "id" in product && product.id;

  const metadata = (product?.metadata ?? {}) as Record<string, string>;
  const title = product?.name ?? "Artwork details";
  const maker = metadata.maker ?? "Independent maker";
  const story =
    product?.description ??
    "A handmade piece created with care, intended to bring calm and meaning to a child’s learning space.";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16">
        {!product ? (
          <section className="rounded-2xl border border-slate-200 bg-white p-8">
            <h1 className="text-2xl font-semibold">This piece isn’t available yet</h1>
            <p className="mt-2 text-sm text-slate-600">
              We update the shop slowly and thoughtfully. Please explore other
              pieces or return later.
            </p>
            <Link href="/shop" className="mt-4 inline-flex text-sm font-medium text-slate-700">
              Back to the shop
            </Link>
          </section>
        ) : (
          <>
            <section className="grid gap-8 lg:grid-cols-2">
              <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100">
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={title}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-slate-400">
                    <span className="text-sm">No image</span>
                  </div>
                )}
              </div>
              <div className="space-y-4">
                <h1 className="text-3xl font-semibold">{title}</h1>
                <p className="text-sm text-slate-600">Made by {maker}</p>
                <p className="text-lg font-medium text-slate-900">
                  {formatCurrency(product.priceCents, product.currency)}
                </p>
                {canPurchase ? (
                  <PurchaseButton
                    productId={product.id!}
                    successPath="/dashboard?status=success"
                    cancelPath={`/shop/${params.slug}`}
                    label="Purchase with care"
                  />
                ) : (
                  <p className="mt-4 text-sm text-slate-500">
                    This piece isn’t available for purchase right now.
                  </p>
                )}
              </div>
            </section>

            <Card>
              <CardHeader>
                <CardTitle>Story</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">{story}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Details</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li>
                    Materials:{" "}
                    {metadata.materials ?? "Natural fibers and safe pigments"}
                  </li>
                  <li>Origin: {metadata.origin ?? "Handmade in small batches"}</li>
                  <li>Size: {metadata.size ?? "Small, display-friendly"}</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-slate-600">
                  Each purchase helps sustain MonAlo’s learning platform, keeping
                  courses calm, accessible, and focused on children.
                </p>
              </CardContent>
            </Card>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
