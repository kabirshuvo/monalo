import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { authOptions } from "app/api/auth/[...nextauth]/route";
import prisma from "app/lib/prisma";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Prisma } from "../../generated/prisma/client";
import {
  formatCurrency,
  formatDateISO,
  formatDateTimeISO,
} from "app/lib/format";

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
        <main className="mx-auto max-w-3xl px-6 py-16">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h1 className="text-2xl font-semibold">Sign in required</h1>
            <p className="mt-2 text-sm text-slate-600">
              You need to sign in to view your dashboard.
            </p>
            <Link
              href="/api/auth/signin"
              className="mt-4 inline-flex items-center rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white"
            >
              Sign in
            </Link>
          </div>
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
    .map((entitlement) => entitlement.productId)
    .filter((id): id is string => Boolean(id));

  const courses = productIds.length
    ? await prisma.course.findMany({
        where: { productId: { in: productIds } },
        include: { lessons: { select: { id: true } } },
      })
    : [];

  const lessonIds = courses.flatMap((course) =>
    course.lessons.map((lesson) => lesson.id)
  );

  const completions = lessonIds.length
    ? await prisma.lessonCompletion.findMany({
        where: { userId, lessonId: { in: lessonIds } },
      })
    : [];

  const completedSet = new Set(completions.map((completion) => completion.lessonId));
  const progressByProduct = new Map(
    courses.map((course) => {
      const total = course.lessons.length;
      const completed = course.lessons.filter((lesson) =>
        completedSet.has(lesson.id)
      ).length;

      return [course.productId, { total, completed }];
    })
  );

  const displayName = user?.name ?? user?.email ?? "there";
  const roleLabel = user?.role === "ADMIN" ? "Admin" : "Guardian";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-12">
        <header className="space-y-2">
          <h1 className="text-3xl font-semibold">Welcome, {displayName}</h1>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
              Role: {roleLabel}
            </span>
            <span>
              Points balance: <span className="font-medium">{user?.points ?? 0}</span>
            </span>
          </div>
        </header>

        {roleLabel === "Admin" && (
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-medium">Admin overview</h2>
            <p className="mt-2 text-sm text-slate-600">
              Keep the platform calm and clear. Review products and learning
              updates when you’re ready.
            </p>
            <Link href="/admin" className="mt-4 inline-flex text-sm font-medium text-slate-700">
              Go to admin
            </Link>
          </section>
        )}

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-medium">Your learning access</h2>
          {entitlements.length === 0 ? (
            <p className="mt-3 text-sm text-slate-600">
              No courses yet. When you enroll, they’ll appear here.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-200">
              {entitlements.map((entitlement) => {
                const entitlementDate =
                  (entitlement as { grantedAt?: Date | string | null }).grantedAt ??
                  entitlement.createdAt;

                const progress = progressByProduct.get(entitlement.productId);
                const progressLabel = progress
                  ? `${progress.completed}/${progress.total} lessons completed`
                  : "Lessons coming soon";
                const courseSlug = entitlement.product?.slug;

                return (
                  <li key={entitlement.id} className="py-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {entitlement.product?.name ?? "Untitled"}
                        </p>
                        <p className="text-xs text-slate-500">
                          Added {formatDateISO(entitlementDate)}
                        </p>
                        <p className="text-xs text-slate-600">{progressLabel}</p>
                      </div>
                      {courseSlug && (
                        <Link
                          href={`/courses/${courseSlug}/lessons`}
                          className="text-xs font-medium text-slate-700"
                        >
                          Start lessons
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-medium">Recent orders</h2>
          {orders.length === 0 ? (
            <p className="mt-3 text-sm text-slate-600">
              You have no orders yet.
            </p>
          ) : (
            <div className="mt-4 space-y-6">
              {orders.map((order) => (
                <div key={order.id} className="rounded-lg border border-slate-100 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Order {order.id.slice(0, 8)}
                      </p>
                      <p className="text-xs text-slate-500">
                        {formatDateTimeISO(order.createdAt)}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-slate-900">
                        {formatCurrency(order.totalCents, order.currency)}
                      </p>
                      <p className="text-xs text-slate-500">{order.status}</p>
                    </div>
                  </div>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700">
                    {order.items.map(
                      (item: OrderWithItemsAndProducts["items"][number]) => (
                      <li key={item.id} className="flex justify-between">
                        <span>{item.product?.name ?? "Item"}</span>
                        <span>x{item.quantity ?? 1}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  );
}
