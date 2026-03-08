import Link from "next/link";
import LandingHeaderClient from "@/app/landing/LandingHeaderClient";

export const metadata = {
  title: "How it works - MonAlo",
  description:
    "MonAlo is built for children and their guardians. Learning comes first; everything else supports it.",
};

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white flex flex-col">
      <LandingHeaderClient />

      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <h1 className="text-2xl font-semibold text-gray-900 sm:text-3xl">
            How it works
          </h1>
          <p className="mt-4 text-gray-600">
            MonAlo is built for children and their guardians. Learning comes
            first; everything else supports it.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:gap-10">
            <div className="space-y-3 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900">
                For guardians
              </h2>
              <p className="text-sm text-gray-600">
                Clear, age-appropriate courses you can trust. No pressure, no
                jargon. You see what your child will learn and how the platform
                keeps things safe and calm.
              </p>
            </div>
            <div className="space-y-3 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-gray-900">
                For learners
              </h2>
              <p className="text-sm text-gray-600">
                Short, gentle steps and creative projects. Children explore at
                their own pace — building confidence, focus, and curiosity without
                hurry.
              </p>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-gray-900">
              Learning, shop, and stories
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Courses are at the heart of MonAlo. Our small shop sells handmade
              art and crafts to sustain the platform — no donations. The blog
              offers thoughtful stories for families. Everything is designed to
              feel human and unhurried.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/"
              className="rounded-full border border-gray-300 bg-white px-6 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Back to home
            </Link>
            <Link
              href="/courses"
              className="rounded-full bg-gray-900 px-6 py-2.5 text-sm font-medium text-white hover:bg-gray-800"
            >
              Explore courses
            </Link>
          </div>
        </div>
      </main>

      <footer className="px-4 sm:px-6 lg:px-8 py-8 sm:py-12 border-t border-gray-100">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm text-gray-600 text-center">
            A learning platform for everyone. No pressure. No rush.
          </p>
        </div>
      </footer>
    </div>
  );
}
