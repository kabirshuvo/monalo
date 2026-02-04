import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

const highlights = [
  {
    title: "Guided lessons",
    description: "Step-by-step videos and templates that keep you in flow."
  },
  {
    title: "Curated kits",
    description: "Everything you need, delivered in one calming box."
  },
  {
    title: "Gentle community",
    description: "Supportive feedback and monthly creative prompts."
  }
];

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
        <header className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Monalo Studio
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Learn to make beautiful things
            </h1>
            <p className="text-lg text-slate-600">
              Practical art & craft courses, friendly lessons, and curated kits
              to get you creating.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/courses"
                className="rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white shadow-sm"
              >
                Browse Courses
              </Link>
              <Link
                href="/shop"
                className="rounded-full border border-slate-200 px-6 py-3 text-sm font-medium text-slate-700"
              >
                Shop Kits
              </Link>
            </div>
            <div className="flex flex-wrap gap-6 text-sm text-slate-500">
              <span>4.9★ average rating</span>
              <span>2k+ makers enrolled</span>
              <span>New drops every month</span>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="space-y-4">
              <p className="text-sm font-medium text-slate-900">
                Create at a calm pace
              </p>
              <p className="text-sm text-slate-500">
                Build a soothing practice with bite-sized lessons and gentle
                guidance.
              </p>
              <div className="grid gap-3">
                {highlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-200 px-4 py-3"
                  >
                    <p className="text-sm font-medium text-slate-900">
                      {item.title}
                    </p>
                    <p className="text-xs text-slate-500">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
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
