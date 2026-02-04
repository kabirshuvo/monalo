import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const featuredItems = [
  "Featured item placeholder",
  "Featured item placeholder",
  "Featured item placeholder"
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-16">
        <header className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 text-center">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Learn to make beautiful things
          </h1>
          <p className="text-lg text-slate-600">
            Practical art & craft courses, friendly lessons, and curated kits to
            get you creating.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/courses"
              className="rounded-md bg-slate-900 px-6 py-3 text-sm font-medium text-white"
            >
              Browse Courses
            </Link>
            <Link
              href="/shop"
              className="rounded-md border border-slate-200 px-6 py-3 text-sm font-medium text-slate-700"
            >
              Shop Kits
            </Link>
          </div>
        </header>

        <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold">Featured picks</h2>
              <p className="mt-1 text-sm text-slate-600">
                A few highlights from our latest courses and kits.
              </p>
            </div>
            <Link href="/courses" className="text-sm font-medium text-slate-900">
              View all
            </Link>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredItems.map((label, index) => (
              <div
                key={`${label}-${index}`}
                className="rounded-xl border border-dashed border-slate-200 p-4 text-sm text-slate-500"
              >
                {label}
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
