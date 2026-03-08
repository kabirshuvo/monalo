import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import prisma from "app/lib/prisma";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Stories and reflections for guardians and learners. Calm, educational writing for slow reading or listening.",
};

const getReadingTime = (content: string | null) => {
  if (!content) return 3;
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(3, Math.ceil(words / 200));
};

const getSummary = (content: string | null) => {
  if (!content) return "Thoughtful reflections on learning, creativity, and care.";
  const trimmed = content.replace(/\s+/g, " ").trim();
  if (trimmed.length <= 140) return trimmed;
  return `${trimmed.slice(0, 140)}…`;
};

export default async function BlogPage() {
  let posts: Array<{
    title: string;
    slug: string;
    content: string | null;
    createdAt: Date;
  }> = [];

  try {
    posts = await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
    });
  } catch {
    posts = [];
  }

  const displayPosts = posts.map((post) => ({
    title: post.title,
    slug: post.slug,
    summary: getSummary(post.content),
    minutes: getReadingTime(post.content),
    date: post.createdAt,
  }));

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-4 py-16 sm:px-6">
        <section className="space-y-4">
          <h1 className="text-3xl font-semibold">Stories & reflections</h1>
          <p className="text-slate-600">
            The MonAlo blog shares thoughtful stories for guardians and learners.
            Calm, educational writing meant for slow reading or listening.
          </p>
        </section>

        {displayPosts.length === 0 ? (
          <section className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <h2 className="text-xl font-semibold text-slate-900">
              No articles yet
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              The first story is always the hardest to write—and the most
              rewarding.
            </p>
          </section>
        ) : (
          <section className="space-y-6">
            {displayPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}>
                <article className="rounded-xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-xl font-semibold text-slate-900">
                      {post.title}
                    </h2>
                    <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      {post.minutes} min read
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-slate-600">{post.summary}</p>
                </article>
              </Link>
            ))}
          </section>
        )}
      </main>
      <Footer />
    </div>
  );
}
