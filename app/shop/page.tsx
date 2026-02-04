import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ShopPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16">
        <section className="space-y-4">
          <h1 className="text-3xl font-semibold">Art & crafts that support learning</h1>
          <p className="max-w-3xl text-slate-600">
            This small shop helps sustain MonAlo’s learning platform. Every piece
            is handmade, cultural, and calm — with no pressure or urgency.
          </p>
        </section>

        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              title: "Quiet clay bowl",
              description: "Hand-formed, soft glaze, made in small batches.",
              price: "$32",
              slug: "quiet-clay-bowl",
            },
            {
              title: "Story stitch pouch",
              description: "Simple stitching inspired by family stories.",
              price: "$24",
              slug: "story-stitch-pouch",
            },
            {
              title: "Ink & leaf print",
              description: "Nature-based print for calm spaces.",
              price: "$18",
              slug: "ink-leaf-print",
            },
            {
              title: "Woven mini mat",
              description: "Warm textures with gentle colors.",
              price: "$28",
              slug: "woven-mini-mat",
            },
            {
              title: "Paper collage set",
              description: "Made from recycled paper and soft pigments.",
              price: "$22",
              slug: "paper-collage-set",
            },
            {
              title: "Hand-painted tile",
              description: "A small piece of culture and care.",
              price: "$30",
              slug: "hand-painted-tile",
            },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="aspect-[4/3] rounded-lg bg-slate-100" />
              <h2 className="mt-4 text-base font-semibold text-slate-900">
                {item.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600">{item.description}</p>
              <p className="mt-3 text-sm font-medium text-slate-900">
                {item.price}
              </p>
              <Link
                href={`/shop/${item.slug}`}
                className="mt-3 inline-flex text-sm font-medium text-slate-700"
              >
                View details
              </Link>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
