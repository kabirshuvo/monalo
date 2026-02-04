import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-16">
        <h1 className="text-3xl font-semibold">About Monalo</h1>
        <p className="text-slate-600">
          Monalo is a calm place to learn, create, and grow through thoughtful
          lessons and crafted kits.
        </p>
        <Link href="/landing" className="text-sm font-medium text-slate-900">
          Back to landing
        </Link>
      </main>
      <Footer />
    </div>
  );
}
