import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-16">
        <h1 className="text-3xl font-semibold">Contact</h1>
        <p className="text-slate-600">
          Need help or have a question? Email us and we will get back to you.
        </p>
        <Link href="/landing" className="text-sm font-medium text-slate-900">
          Back to landing
        </Link>
      </main>
      <Footer />
    </div>
  );
}
