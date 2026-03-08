import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import prisma from "app/lib/prisma";
import { formatDateISO } from "app/lib/format";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;

  const row = await prisma.blogPost.findUnique({
    where: { slug },
    include: { author: { select: { name: true, email: true } } },
  });

  if (!row || !row.published) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-8">
            <h1 className="text-2xl font-semibold">We couldn't find that story</h1>
            <p className="mt-2 text-sm text-slate-600">
              It may not exist yet or isn’t published. Try another from the blog.
            </p>
            <Link
              href="/blog"
              className="mt-4 inline-flex text-sm font-medium text-slate-700 hover:text-slate-900"
            >
              Back to blog
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const authorLabel =
    row.author?.name ?? row.author?.email ?? null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <article className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
          <header className="space-y-4 border-b border-slate-100 pb-8">
            <Link
              href="/blog"
              className="text-sm font-medium text-slate-600 hover:text-slate-900"
            >
              ← Stories & reflections
            </Link>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              {row.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500">
              <time dateTime={row.createdAt.toISOString()}>
                {formatDateISO(row.createdAt)}
              </time>
              {authorLabel && (
                <span className="text-slate-600">{authorLabel}</span>
              )}
            </div>
          </header>
          <div className="mt-8">
            {row.content ? (
              <div className="prose prose-slate max-w-none prose-p:leading-relaxed prose-headings:font-semibold prose-headings:text-slate-900">
                <div className="whitespace-pre-wrap text-slate-700">
                  {row.content}
                </div>
              </div>
            ) : (
              <p className="text-slate-600">This article has no content yet.</p>
            )}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
