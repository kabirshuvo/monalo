import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-16">
        <h1 className="text-3xl font-semibold">Careers</h1>
        <p className="text-slate-600">
          We are not hiring right now, but we would love to hear from you.
        </p>
        <Link href="/landing" className="text-sm font-medium text-slate-900">
          Back to landing
        </Link>
      </main>
      <Footer />
    </div>
  );
}
