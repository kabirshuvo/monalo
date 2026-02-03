import { getServerSession } from "next-auth/next";
import { authOptions } from "app/api/auth/[...nextauth]/route";
import prisma from "app/lib/prisma";
import AdminProductForm from "app/components/AdminProductForm";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "ADMIN") {
    return (
      <main className="mx-auto max-w-3xl px-6 py-16">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-800">
          <h1 className="text-2xl font-semibold">Forbidden — admin only</h1>
          <p className="mt-2 text-sm">
            You do not have access to this page.
          </p>
        </div>
      </main>
    );
  }

  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Admin — Products</h1>
        <p className="text-sm text-slate-600">
          Create and manage products available for checkout.
        </p>
      </header>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-medium">Create a product</h2>
        <p className="mt-1 text-sm text-slate-600">
          Use the form below to add a new product to the catalog.
        </p>
        <div className="mt-4">
          <AdminProductForm />
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-medium">Existing products</h2>
        <ul className="mt-4 divide-y divide-slate-200">
          {products.map((product) => (
            <li key={product.id} className="py-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-base font-semibold text-slate-900">
                    {product.name}
                  </p>
                  <p className="text-sm text-slate-600">/{product.slug}</p>
                </div>
                <div className="text-sm text-slate-600">
                  {new Intl.NumberFormat("en-US", {
                    style: "currency",
                    currency: product.currency.toUpperCase(),
                  }).format(product.priceCents / 100)}
                </div>
              </div>
              <div className="mt-2 text-xs text-slate-500">
                Published: {product.metadata ? "Yes" : "No"}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
