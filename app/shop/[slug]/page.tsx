import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import prisma from "app/lib/prisma";
import { formatCurrency } from "app/lib/format";

type PageProps = {
  params: { slug: string };
};

export default async function ProductDetailPage({ params }: PageProps) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
  });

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
            <section className="grid gap-10 lg:grid-cols-2">
              <div className="aspect-[4/3] rounded-2xl bg-slate-100" />
              <div className="space-y-4">
                <h1 className="text-3xl font-semibold">{title}</h1>
                <p className="text-sm text-slate-600">Made by {maker}</p>
                <p className="text-lg font-medium text-slate-900">
                  {formatCurrency(product.priceCents, product.currency)}
                </p>
                <button className="mt-4 inline-flex items-center rounded-md bg-purple-600 px-6 py-3 text-sm font-medium text-white hover:bg-purple-700">
                  Purchase with care
                </button>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-semibold">Story</h2>
              <p className="text-slate-600">{story}</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-2xl font-semibold">Details</h2>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>Materials: {metadata.materials ?? "Natural fibers and safe pigments"}</li>
                <li>Origin: {metadata.origin ?? "Handmade in small batches"}</li>
                <li>Size: {metadata.size ?? "Small, display-friendly"}</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6">
              <p className="text-sm text-slate-600">
                Each purchase helps sustain MonAlo’s learning platform, keeping
                courses calm, accessible, and focused on children.
              </p>
            </section>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
