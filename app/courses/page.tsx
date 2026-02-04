import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-16">
        <section className="space-y-4">
          <h1 className="text-3xl font-semibold">Courses for calm, steady learning</h1>
          <p className="max-w-3xl text-slate-600">
            MonAlo courses are designed for children with guardians in mind —
            simple steps, safe materials, and clear outcomes you can trust.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Learning paths</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Ages 4–6",
                description: "Playful exploration and gentle making.",
              },
              {
                title: "Ages 7–9",
                description: "Creative confidence with guided steps.",
              },
              {
                title: "Ages 10–12",
                description: "Thoughtful projects with reflection.",
              },
            ].map((path) => (
              <div key={path.title} className="rounded-xl border border-slate-200 bg-white p-5">
                <h3 className="text-base font-semibold text-slate-900">{path.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{path.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">Course highlights</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Color & feeling",
                age: "Ages 4–6",
                description: "Children explore how colors express feelings.",
                outcome: "Builds emotional expression through art.",
                slug: "color-and-feeling",
              },
              {
                title: "Story-making",
                age: "Ages 7–9",
                description: "Simple storytelling with drawing and collage.",
                outcome: "Strengthens confidence in sharing ideas.",
                slug: "story-making",
              },
              {
                title: "Quiet craft studio",
                age: "Ages 10–12",
                description: "Slow, mindful projects with thoughtful steps.",
                outcome: "Develops focus and steady problem-solving.",
                slug: "quiet-craft-studio",
              },
              {
                title: "Patterns from nature",
                age: "Ages 7–9",
                description: "Discover patterns and build creative routines.",
                outcome: "Encourages observation and curiosity.",
                slug: "patterns-from-nature",
              },
            ].map((course) => (
              <div key={course.title} className="rounded-xl border border-slate-200 bg-white p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  {course.age}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-slate-900">
                  {course.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">{course.description}</p>
                <p className="mt-3 text-sm text-slate-700">
                  Learning outcome: {course.outcome}
                </p>
                <Link
                  href={`/courses/${course.slug}`}
                  className="mt-4 inline-flex text-sm font-medium text-slate-700"
                >
                  View Course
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
