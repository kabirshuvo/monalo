import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function CoursesPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-6 py-16">
        <h1 className="text-3xl font-semibold">Browse Courses</h1>
        <p className="text-slate-600">
          Courses will appear here soon. We are curating lessons and guided
          projects for calm, focused learning.
        </p>
        <Link href="/landing" className="text-sm font-medium text-slate-900">
          Back to landing
        </Link>
      </main>
      <Footer />
    </div>
  );
}
