import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-6xl flex-col px-6 py-16">
        <section className="text-center space-y-6">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
            Learning first, always
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-slate-900 leading-tight">
            A calm, child-safe place for learning and creativity.
          </h1>
          <p className="mx-auto max-w-2xl text-lg sm:text-xl text-slate-600 leading-relaxed">
            MonAlo helps children explore, create, and grow — with clear guidance
            and a gentle pace that guardians can trust.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/courses"
              className="inline-flex items-center justify-center rounded-md bg-purple-600 px-6 py-3 text-sm font-medium text-white hover:bg-purple-700"
            >
              Explore Learning
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-slate-700 hover:text-slate-900"
            >
              Learn About MonAlo
            </Link>
          </div>
        </section>

        <section className="mt-16 space-y-4">
          <h2 className="text-2xl font-semibold">Who it is for</h2>
          <p className="text-slate-600 leading-relaxed max-w-3xl">
            MonAlo is designed for children and the guardians who support them.
            We focus on safe learning, creativity, and gentle guidance so families
            can feel confident and unhurried.
          </p>
        </section>

        <section className="mt-14 space-y-6">
          <h2 className="text-2xl font-semibold">What children learn</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Creative thinking",
                description: "Open-ended projects that encourage curiosity and ideas.",
              },
              {
                title: "Careful expression",
                description: "Gentle ways to share feelings and stories through art.",
              },
              {
                title: "Confident making",
                description: "Step-by-step guidance that builds steady confidence.",
              },
              {
                title: "Thoughtful reflection",
                description: "Space to notice, reflect, and learn from each creation.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="text-base font-semibold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 space-y-4">
          <h2 className="text-2xl font-semibold">Trust & values</h2>
          <ul className="space-y-3 text-slate-600 max-w-3xl">
            <li>Child-safe learning spaces with calm guidance.</li>
            <li>Thoughtful pacing that respects how children learn.</li>
            <li>Long-term growth over quick results or pressure.</li>
          </ul>
        </section>

        <section className="mt-14 space-y-4">
          <h2 className="text-2xl font-semibold">Supporting art & crafts</h2>
          <p className="text-slate-600 leading-relaxed max-w-3xl">
            MonAlo also offers small art and craft pieces created with care. These
            purchases help sustain the learning platform without donations — always
            secondary to children’s learning.
          </p>
          <Link href="/shop" className="text-sm font-medium text-slate-700 hover:text-slate-900">
            Visit the calm shop
          </Link>
        </section>

        <section className="mt-14 space-y-4">
          <h2 className="text-2xl font-semibold">Stories & blog</h2>
          <p className="text-slate-600 leading-relaxed max-w-3xl">
            We share thoughtful stories for guardians and learners — reflections
            on creativity, culture, and learning that can be read slowly or listened to.
          </p>
          <Link href="/blog" className="text-sm font-medium text-slate-700 hover:text-slate-900">
            Read stories with care
          </Link>
        </section>

        <section className="mt-16 rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <h2 className="text-2xl font-semibold">
            Begin your child’s learning journey with care.
          </h2>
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
