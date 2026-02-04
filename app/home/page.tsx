import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getServerSession } from "next-auth/next";
import { authOptions } from "app/api/auth/[...nextauth]/route";
import prisma from "app/lib/prisma";

export default async function HomePage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <main className="mx-auto w-full max-w-6xl px-6 py-16">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h1 className="text-2xl font-semibold">Welcome back</h1>
            <p className="mt-2 text-sm text-slate-600">
              Please sign in to see personalized recommendations.
            </p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const name = session.user?.name ?? "there";
  const recent = await prisma.product.findMany({
    take: 6,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16">
        <section className="space-y-2">
          <h1 className="text-3xl font-semibold">Welcome back, {name}</h1>
          <p className="text-sm text-slate-600">
            Here are some fresh picks to keep your momentum going.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">Recommended for you</h2>
              <p className="mt-1 text-sm text-slate-600">
                Based on recent activity and new releases.
              </p>
            </div>
            <Link href="/courses" className="text-sm font-medium text-slate-900">
              Explore all
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((product) => (
              <div
                key={product.id}
                className="rounded-xl border border-slate-200 p-5"
              >
                <p className="text-base font-semibold text-slate-900">
                  {product.name}
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  {product.description ?? "A curated course to level up your craft."}
                </p>
                <Link
                  href={`/shop/${product.slug}`}
                  className="mt-4 inline-flex text-sm font-medium text-slate-900"
                >
                  View details
                </Link>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
