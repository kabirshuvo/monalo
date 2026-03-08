import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import prisma from "app/lib/prisma";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Calm, steady courses for children — designed with guardians in mind. Simple steps, safe materials, clear outcomes.",
};

export default async function CoursesPage() {
  let courses: Array<{
    id: string;
    title: string;
    slug: string;
    summary: string | null;
    outcome: string | null;
    ageRange: string | null;
  }> = [];

  try {
    const rows = await prisma.course.findMany({
      orderBy: { createdAt: "desc" },
      include: { product: true },
    });
    courses = rows
      .filter((c) => c.product != null)
      .map((c) => ({
        id: c.id,
        title: c.title,
        slug: c.slug,
        summary: c.summary,
        outcome: c.outcome,
        ageRange: c.ageRange,
      }));
  } catch {
    courses = [];
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-12 sm:px-6 sm:py-16">
        <section className="space-y-4">
          <h1 className="text-3xl font-semibold">
            Courses for calm, steady learning
          </h1>
          <p className="max-w-3xl text-slate-600">
            MonAlo courses are designed for children with guardians in mind —
            simple steps, safe materials, and clear outcomes you can trust.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-semibold">Learning paths</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Ages 4–6",
                description: "Playful exploration and gentle making.",
              },
              {
                title: "Ages 7–9",
                description: "Creative confidence with guided steps.",
              },
              {
                title: "Ages 10–12",
                description: "Thoughtful projects with reflection.",
              },
            ].map((path) => (
              <Card key={path.title}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{path.title}</CardTitle>
                  <CardDescription>{path.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-2xl font-semibold">Course highlights</h2>
          {courses.length === 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>Your learning journey begins here</CardTitle>
                <CardDescription>
                  Browse our collection and find what sparks your curiosity.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-500">
                  Courses will appear here once they’re added.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {courses.map((course) => (
                <Card key={course.id} className="flex flex-col">
                  <CardHeader className="pb-2">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                      {course.ageRange ?? "Ages 6–12"}
                    </p>
                    <CardTitle className="mt-1 text-lg">
                      {course.title}
                    </CardTitle>
                    <CardDescription>
                      {course.summary ?? "A calm learning path with clear steps."}
                    </CardDescription>
                    {course.outcome && (
                      <p className="mt-2 text-sm text-slate-700">
                        Learning outcome: {course.outcome}
                      </p>
                    )}
                  </CardHeader>
                  <CardFooter className="mt-auto pt-0">
                    <Link
                      href={`/courses/${course.slug}`}
                      className="text-sm font-medium text-slate-700 hover:text-slate-900"
                    >
                      View course
                    </Link>
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
