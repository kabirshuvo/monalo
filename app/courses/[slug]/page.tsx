import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { authOptions } from "app/api/auth/[...nextauth]/route";
import prisma from "app/lib/prisma";
import { formatCurrency } from "app/lib/format";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import PurchaseButton from "../../components/PurchaseButton";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";

type PageProps = {
  params: { slug: string };
};

const courseData = [
  {
    slug: "color-and-feeling",
    title: "Color & feeling",
    age: "Ages 4–6",
    summary: "Children explore how colors express feelings through gentle art prompts.",
    outcome: "Builds emotional expression and early creative confidence.",
  },
  {
    slug: "story-making",
    title: "Story-making",
    age: "Ages 7–9",
    summary: "Simple storytelling with drawing and collage that invites calm sharing.",
    outcome: "Strengthens confidence in sharing ideas and imagination.",
  },
  {
    slug: "quiet-craft-studio",
    title: "Quiet craft studio",
    age: "Ages 10–12",
    summary: "Slow, mindful projects with thoughtful steps and clear guidance.",
    outcome: "Develops focus and steady problem-solving.",
  },
  {
    slug: "patterns-from-nature",
    title: "Patterns from nature",
    age: "Ages 7–9",
    summary: "Discover patterns and build creative routines inspired by nature.",
    outcome: "Encourages observation and curiosity.",
  },
];

export default function CourseDetailPage({ params }: PageProps) {
  const course = courseData.find((item) => item.slug === params.slug);

  return (
    <CourseDetailPageContent params={params} course={course} />
  );
}

async function CourseDetailPageContent({
  params,
  course,
}: PageProps & { course: (typeof courseData)[number] | undefined }) {
  const session = await getServerSession(authOptions);
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
  });

  const entitlement =
    session?.user?.id && product
      ? await prisma.entitlement.findUnique({
          where: {
            userId_productId: {
              userId: session.user.id,
              productId: product.id,
            },
          },
        })
      : null;

  const displayCourse =
    course ??
    (product
      ? {
          slug: product.slug,
          title: product.name,
          age: "Ages 6–12",
          summary:
            product.description ??
            "A calm, guided course designed for steady learning.",
          outcome: "Builds confidence with gentle creative steps.",
        }
      : undefined);

  const priceLabel = product
    ? formatCurrency(product.priceCents, product.currency.toUpperCase())
    : null;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-6 py-16">
        {!displayCourse ? (
          <section className="rounded-2xl border border-slate-200 bg-white p-8">
            <h1 className="text-2xl font-semibold">This course isn’t ready yet</h1>
            <p className="mt-2 text-sm text-slate-600">
              We add new courses slowly and carefully. Please return soon.
            </p>
            <Link href="/courses" className="mt-4 inline-flex text-sm font-medium text-slate-700">
              Back to courses
            </Link>
          </section>
        ) : (
          <>
            <header className="space-y-2">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                {displayCourse.age}
              </p>
              <h1 className="text-3xl font-semibold">{displayCourse.title}</h1>
              <p className="text-slate-600">{displayCourse.summary}</p>
            </header>

            <Card>
              <CardHeader>
                <CardTitle>Learning outcome</CardTitle>
                <CardDescription>{displayCourse.outcome}</CardDescription>
              </CardHeader>
            </Card>

            {product && (
              <Card>
                <CardHeader>
                  <CardTitle>Course access</CardTitle>
                  <CardDescription>
                    Keep learning calm and consistent with guardian-approved access.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-sm text-slate-700">
                    <span className="font-medium">Price:</span>{" "}
                    {priceLabel ?? "Contact us"}
                  </div>
                </CardContent>
                <CardFooter>
                  {entitlement ? (
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-sm text-emerald-700">
                        You are enrolled.
                      </span>
                      <Link
                        href={`/courses/${params.slug}/lessons`}
                        className={buttonVariants({ variant: "default" })}
                      >
                        Start lessons
                      </Link>
                    </div>
                  ) : session ? (
                    <PurchaseButton
                      productId={product.id}
                      cancelPath={`/courses/${params.slug}`}
                    />
                  ) : (
                    <Link
                      href="/api/auth/signin"
                      className="rounded-md border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700"
                    >
                      Sign in to enroll
                    </Link>
                  )}
                </CardFooter>
              </Card>
            )}

            <section className="space-y-3">
              <h2 className="text-lg font-semibold">For guardians</h2>
              <p className="text-sm text-slate-600">
                This course is designed to feel safe and clear, with short sessions
                and simple materials. Guardians can guide gently or step back as
                children explore.
              </p>
            </section>

            <div>
              <Link
                href="/courses"
                className="inline-flex items-center rounded-md bg-purple-600 px-6 py-3 text-sm font-medium text-white hover:bg-purple-700"
              >
                View other courses
              </Link>
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
