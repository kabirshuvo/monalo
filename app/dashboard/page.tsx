import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { authOptions } from "app/api/auth/[...nextauth]/route";
import prisma from "app/lib/prisma";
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
  select: { points: true; email: true; name: true };
}>;

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return (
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
        select: { points: true, email: true, name: true },
      }) as Promise<UserPointsSelect>,
    ])) as [
      EntitlementWithProduct[],
      OrderWithItemsAndProducts[],
      UserPointsSelect,
    ];

  const displayName = user?.name ?? user?.email ?? "there";

  return (
    <main className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-6 py-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Welcome, {displayName}</h1>
        <p className="text-sm text-slate-600">
          Points balance: <span className="font-medium">{user?.points ?? 0}</span>
        </p>
      </header>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-medium">Your entitlements</h2>
        {entitlements.length === 0 ? (
          <p className="mt-3 text-sm text-slate-600">
            No entitlements yet. Purchases will appear here.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-slate-200">
            {entitlements.map((entitlement) => {
              const entitlementDate =
                (entitlement as { grantedAt?: Date | string | null }).grantedAt ??
                entitlement.createdAt;

              return (
                <li key={entitlement.id} className="py-4">
                  <p className="text-sm font-semibold text-slate-900">
                    {entitlement.product?.name ?? "Untitled"}
                  </p>
                  <p className="text-xs text-slate-500">
                    Granted {formatDateISO(entitlementDate)}
                  </p>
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
  );
}
