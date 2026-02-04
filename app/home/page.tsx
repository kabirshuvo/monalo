import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { getServerSession } from "next-auth/next";
import { authOptions } from "app/api/auth/[...nextauth]/route";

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

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-16">
        <section className="space-y-4">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
            Welcome back, {name}
          </p>
          <h1 className="text-4xl sm:text-5xl font-light">
            Learning that feels calm and kind.
          </h1>
          <p className="max-w-2xl text-lg text-slate-600">
            MonAlo is a gentle learning space for children, with clear guidance
            for guardians who want safe, steady progress.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">For guardians</h2>
          <p className="max-w-3xl text-slate-600">
            Every course is designed to feel safe, clear, and age-appropriate.
            You can explore learning paths without pressure or confusing choices.
          </p>
        </section>

        <section className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-semibold">Featured learning areas</h2>
            <Link href="/courses" className="text-sm font-medium text-slate-700">
              Explore Learning
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Creative exploration",
                description: "Open-ended projects that encourage curiosity.",
              },
              {
                title: "Story & expression",
                description: "Gentle prompts to build confidence in sharing.",
              },
              {
                title: "Hands-on making",
                description: "Simple materials and calm, guided steps.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="text-base font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Art & crafts support learning</h2>
          <p className="max-w-3xl text-slate-600">
            Our small shop exists to sustain the platform. Every piece is calm,
            handmade, and secondary to children’s learning.
          </p>
          <Link href="/shop" className="text-sm font-medium text-slate-700">
            Visit the shop
          </Link>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Stories & blog</h2>
          <p className="max-w-3xl text-slate-600">
            Thoughtful stories for guardians and learners — written slowly, with
            space for reflection.
          </p>
          <Link href="/blog" className="text-sm font-medium text-slate-700">
            Read the blog
          </Link>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <h2 className="text-2xl font-semibold">Explore learning with care.</h2>
          <div className="mt-4">
            <Link
              href="/courses"
              className="inline-flex items-center justify-center rounded-md bg-purple-600 px-6 py-3 text-sm font-medium text-white hover:bg-purple-700"
            >
              Explore Learning
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
