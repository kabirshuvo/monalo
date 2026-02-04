import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function LandingPage() {
  const welcome: string | null = null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-6xl flex-col items-center px-6 py-16">
        <div className="max-w-3xl w-full space-y-12 lg:space-y-16">
          <div className="space-y-8 text-center">
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-light text-gray-900 leading-tight tracking-tight">
              A calm place to learn, create, and grow.
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 leading-relaxed font-normal max-w-2xl mx-auto">
              MonAlo is a quiet digital space for learning, craft, and thoughtful
              work — built to feel human, not hurried.
            </p>
            {welcome && (
              <p className="mt-4 text-md text-gray-700 italic max-w-2xl mx-auto">
                {welcome}
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-start gap-6 pt-8 justify-center">
            <Link href="/courses">
              <button className="px-8 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-md">
                Explore MonAlo
              </button>
            </Link>
            <Link
              href="/home"
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <span className="text-base font-normal">Learn how it works</span>
              <span className="ml-2">→</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
