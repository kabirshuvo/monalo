import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { authOptions } from "app/api/auth/[...nextauth]/route";
import prisma from "app/lib/prisma";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Prisma } from "../../generated/prisma/client";
import {
  formatCurrency,
  formatDateISO,
  formatDateTimeISO,
} from "app/lib/format";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type EntitlementWithProduct = Prisma.EntitlementGetPayload<{
  include: { product: true };
}>;
type OrderWithItemsAndProducts = Prisma.OrderGetPayload<{
  include: { items: { include: { product: true } } };
}>;
type UserPointsSelect = Prisma.UserGetPayload<{
  select: { points: true; email: true; name: true; role: true };
}>;

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return (
      <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />
        <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <Card>
            <CardHeader>
              <CardTitle>Welcome back</CardTitle>
              <CardDescription>
                Sign in to see your learning progress, purchased courses, and
                order history.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link
                href="/auth/signin"
                className="inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
              >
                Sign in
              </Link>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  const userId = session.user.id;

  const [entitlements, orders, user] =
    (await Promise.all([
      prisma.entitlement.findMany({
        where: { userId },
        include: { product: true },
        orderBy: { createdAt: "desc" },
      }) as Promise<EntitlementWithProduct[]>,
      prisma.order.findMany({
        where: { userId },
        include: { items: { include: { product: true } } },
        orderBy: { createdAt: "desc" },
      }) as Promise<OrderWithItemsAndProducts[]>,
      prisma.user.findUnique({
        where: { id: userId },
        select: { points: true, email: true, name: true, role: true },
      }) as Promise<UserPointsSelect>,
    ])) as [
      EntitlementWithProduct[],
      OrderWithItemsAndProducts[],
      UserPointsSelect,
    ];

  const productIds = entitlements
    .map((e) => e.productId)
    .filter((id): id is string => Boolean(id));

  const courses =
    productIds.length > 0
      ? await prisma.course.findMany({
          where: { productId: { in: productIds } },
          include: { lessons: { select: { id: true } }, product: true },
        })
      : [];

  const lessonIds = courses.flatMap((c) => c.lessons.map((l) => l.id));
  const completions =
    lessonIds.length > 0
      ? await prisma.lessonCompletion.findMany({
          where: { userId, lessonId: { in: lessonIds } },
        })
      : [];

  const completedSet = new Set(completions.map((c) => c.lessonId));
  const progressByProduct = new Map(
    courses.map((course) => {
      const total = course.lessons.length;
      const completed = course.lessons.filter((l) => completedSet.has(l.id)).length;
      return [course.productId, { total, completed }];
    })
  );

  const productToCourseSlug = new Map(
    courses.map((c) => [c.productId, c.slug])
  );

  const displayName = user?.name ?? user?.email ?? "there";
  const roleLabel = user?.role === "ADMIN" ? "Admin" : "Guardian";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12 sm:px-6">
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold">Welcome, {displayName}</h1>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
              {roleLabel}
            </span>
            <span>
              Points: <span className="font-medium">{user?.points ?? 0}</span>
            </span>
          </div>
        </header>

        {roleLabel === "Admin" && (
          <Card>
            <CardHeader>
              <CardTitle>Admin</CardTitle>
              <CardDescription>
                Manage products, courses, lessons, and blog posts.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link
                href="/admin"
                className="text-sm font-medium text-slate-700 hover:text-slate-900"
              >
                Go to admin
              </Link>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Your purchased courses</CardTitle>
            <CardDescription>
              Courses you or your child have access to. Start or continue
              lessons anytime.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {entitlements.length === 0 ? (
              <p className="text-sm text-slate-600">
                No courses yet. When you enroll in a course, it will appear
                here.
              </p>
            ) : (
              <ul className="divide-y divide-slate-200">
                {entitlements.map((entitlement) => {
                  const progress = progressByProduct.get(entitlement.productId);
                  const total = progress?.total ?? 0;
                  const completed = progress?.completed ?? 0;
                  const courseSlug = productToCourseSlug.get(entitlement.productId);

                  return (
                    <li key={entitlement.id} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="font-medium text-slate-900">
                            {entitlement.product?.name ?? "Course"}
                          </p>
                          <p className="text-xs text-slate-500">
                            Added {formatDateISO(entitlement.createdAt)}
                          </p>
                          <p className="mt-1 text-sm text-slate-600">
                            Lesson progress: {completed} of {total} completed
                          </p>
                        </div>
                        {courseSlug && (
                          <Link
                            href={`/courses/${courseSlug}/lessons`}
                            className="shrink-0 text-sm font-medium text-slate-700 hover:text-slate-900"
                          >
                            {completed > 0 ? "Continue lessons" : "Start lessons"}
                          </Link>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Order history</CardTitle>
            <CardDescription>
              A record of your purchases. Each order confirms access to the
              course or item.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {orders.length === 0 ? (
              <p className="text-sm text-slate-600">
                No orders yet. When you make a purchase, it will appear here.
              </p>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-lg border border-slate-100 bg-slate-50/50 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="font-medium text-slate-900">
                          Purchase on {formatDateISO(order.createdAt)}
                        </p>
                        <p className="text-xs text-slate-500">
                          {formatDateTimeISO(order.createdAt)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-slate-900">
                          {formatCurrency(order.totalCents, order.currency)}
                        </p>
                        <p className="text-xs text-slate-500 capitalize">
                          {order.status.toLowerCase()}
                        </p>
                      </div>
                    </div>
                    <ul className="mt-3 space-y-1 text-sm text-slate-700">
                      {order.items.map(
                        (item: OrderWithItemsAndProducts["items"][number]) => (
                          <li key={item.id} className="flex justify-between">
                            <span>{item.product?.name ?? "Item"}</span>
                            <span>×{item.quantity ?? 1}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
