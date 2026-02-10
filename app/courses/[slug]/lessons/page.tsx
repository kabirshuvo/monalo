import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { authOptions } from "app/api/auth/[...nextauth]/route";
import prisma from "app/lib/prisma";
import Navbar from "app/components/Navbar";
import Footer from "app/components/Footer";
import LessonCompletionButton from "app/components/LessonCompletionButton";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type PageProps = {
  params: { slug: string };
};

export default async function CourseLessonsPage({ params }: PageProps) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.id) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <main className="mx-auto max-w-3xl px-6 py-16">
          <Card>
            <CardHeader>
              <CardTitle>Sign in required</CardTitle>
              <CardDescription>
                Please sign in to access your lessons.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Link
                href="/api/auth/signin"
                className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white"
              >
                Sign in
              </Link>
            </CardFooter>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
  });

  if (!product) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <main className="mx-auto max-w-3xl px-6 py-16">
          <Card>
            <CardHeader>
              <CardTitle>Course not found</CardTitle>
              <CardDescription>
                We could not find that course. Please try another one.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Link
                href="/courses"
                className="rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700"
              >
                Back to courses
              </Link>
            </CardFooter>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  const course = await prisma.course.findUnique({
    where: { productId: product.id },
    include: {
      lessons: {
        orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      },
    },
  });

  if (!course) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <main className="mx-auto max-w-3xl px-6 py-16">
          <Card>
            <CardHeader>
              <CardTitle>Lessons coming soon</CardTitle>
              <CardDescription>
                This course is not ready yet. Please check back soon.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Link
                href={`/courses/${params.slug}`}
                className="rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700"
              >
                Back to course
              </Link>
            </CardFooter>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  const entitlement = await prisma.entitlement.findUnique({
    where: {
      userId_productId: {
        userId: session.user.id,
        productId: product.id,
      },
    },
  });

  if (!entitlement) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <main className="mx-auto max-w-3xl px-6 py-16">
          <Card>
            <CardHeader>
              <CardTitle>Access required</CardTitle>
              <CardDescription>
                Purchase the course to access the lessons.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Link
                href={`/courses/${params.slug}`}
                className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white"
              >
                View course details
              </Link>
            </CardFooter>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  const lessonIds = course.lessons.map((lesson) => lesson.id);
  const completions = lessonIds.length
    ? await prisma.lessonCompletion.findMany({
        where: {
          userId: session.user.id,
          lessonId: { in: lessonIds },
        },
      })
    : [];

  const completedSet = new Set(completions.map((completion) => completion.lessonId));
  const completedCount = completedSet.size;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-6 py-16">
        <header className="space-y-2">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
            {course.ageRange ?? "Ages 6-12"}
          </p>
          <h1 className="text-3xl font-semibold">{course.title}</h1>
          <p className="text-sm text-slate-600">
            {course.summary ?? "A calm learning path with clear steps."}
          </p>
          <p className="text-sm text-slate-700">
            Progress: {completedCount}/{lessonIds.length} lessons completed
          </p>
        </header>

        {course.lessons.length === 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>No lessons yet</CardTitle>
              <CardDescription>
                Lessons are being prepared. Please check back soon.
              </CardDescription>
            </CardHeader>
          </Card>
        ) : (
          <div className="space-y-4">
            {course.lessons.map((lesson) => (
              <Card key={lesson.id}>
                <CardHeader>
                  <CardTitle>{lesson.title}</CardTitle>
                  <CardDescription>
                    {lesson.content ?? "Lesson content coming soon."}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600">
                    {completedSet.has(lesson.id)
                      ? "You have completed this lesson."
                      : "When ready, mark the lesson complete to track progress."}
                  </p>
                </CardContent>
                <CardFooter>
                  <LessonCompletionButton
                    lessonId={lesson.id}
                    initialCompleted={completedSet.has(lesson.id)}
                  />
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
