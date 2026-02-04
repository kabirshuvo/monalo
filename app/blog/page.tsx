import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import prisma from "app/lib/prisma";

const getReadingTime = (content: string | null) => {
  if (!content) {
    return 3;
  }
  const words = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(3, Math.ceil(words / 200));
};

const getSummary = (content: string | null) => {
  if (!content) {
    return "Thoughtful reflections on learning, creativity, and care.";
  }
  const trimmed = content.replace(/\s+/g, " ").trim();
  if (trimmed.length <= 140) {
    return trimmed;
  }
  return `${trimmed.slice(0, 140)}…`;
};

export default async function BlogPage() {
  let posts: Array<{ title: string; slug: string; content: string | null }> = [];

  try {
    posts = await prisma.blogPost.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      take: 8,
    });
  } catch {
    posts = [];
  }

  const fallbackPosts = [
    {
      title: "Learning at a gentle pace",
      slug: "learning-at-a-gentle-pace",
      summary: "How calm routines help children feel safe and curious.",
      minutes: 4,
    },
    {
      title: "Creative confidence without pressure",
      slug: "creative-confidence-without-pressure",
      summary: "Ways to encourage expression while keeping expectations low.",
      minutes: 5,
    },
    {
      title: "Small rituals for big learning",
      slug: "small-rituals-for-big-learning",
      summary: "Simple moments that build trust and steady progress.",
      minutes: 3,
    },
  ];

  const displayPosts = posts.length
    ? posts.map((post) => ({
        title: post.title,
        slug: post.slug,
        summary: getSummary(post.content),
        minutes: getReadingTime(post.content),
      }))
    : fallbackPosts;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-10 px-6 py-16">
        <section className="space-y-4">
          <h1 className="text-3xl font-semibold">Stories & reflections</h1>
          <p className="text-slate-600">
            The MonAlo blog shares thoughtful stories for guardians and learners.
            Calm, educational writing meant for slow reading or listening.
          </p>
        </section>

        <section className="space-y-6">
          {displayPosts.map((post) => (
            <article
              key={post.slug}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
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
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
