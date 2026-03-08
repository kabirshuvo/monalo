import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { authOptions } from "app/api/auth/[...nextauth]/route";
import prisma from "app/lib/prisma";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LessonCompletionButton from "@/components/LessonCompletionButton";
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
              <CardTitle>Sign in to access your lessons</CardTitle>
              <CardDescription>
                Sign in with your account to see and continue your learning
                progress.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Link
                href="/auth/signin"
                className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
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
              <CardTitle>We couldn't find that course</CardTitle>
              <CardDescription>
                The course may have been moved or doesn't exist yet. Try choosing
                another from the courses page.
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
              <CardTitle>Lessons are on the way</CardTitle>
              <CardDescription>
                This course is still being prepared. Check back soon for new
                lessons.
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
              <CardTitle>Enroll to access lessons</CardTitle>
              <CardDescription>
                Purchase this course to unlock the lessons for you or your
                child.
              </CardDescription>
            </CardHeader>
            <CardFooter>
              <Link
                href={`/courses/${params.slug}`}
                className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
              >
                View course and enroll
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
