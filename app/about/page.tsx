import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why MonAlo exists: a calm, safe space for children to learn and create. For guardians who want clarity, safety, and gentle progress.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-6 py-16">
        <section className="space-y-4">
          <h1 className="text-3xl font-semibold">Why MonAlo exists</h1>
          <p className="text-slate-600">
            MonAlo was created to give children a calm, safe space to learn and
            create — without pressure, noise, or urgency.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Who it is for</h2>
          <p className="text-slate-600">
            MonAlo supports children on their learning journey and the guardians
            who guide them. We focus on clarity, safety, and gentle progress.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">How art & crafts support learning</h2>
          <p className="text-slate-600">
            The MonAlo shop offers small, handmade pieces. Purchases help sustain
            the learning platform so we never need to ask for donations.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Our long-term vision</h2>
          <p className="text-slate-600">
            We are building MonAlo to last — a thoughtful, steady learning home
            for children and families that grows with care.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
