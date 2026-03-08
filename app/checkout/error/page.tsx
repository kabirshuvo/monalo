import Link from "next/link";

export const metadata = {
  title: "Checkout",
  description: "We couldn't complete your purchase.",
};

export default function CheckoutErrorPage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col items-center justify-center px-4 py-16">
      <div className="max-w-md w-full rounded-2xl border border-slate-200 bg-white p-8 text-center">
        <h1 className="text-xl font-semibold text-slate-900">
          We couldn't complete your purchase
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Your payment was not completed. You have not been charged. Please try
          again when you're ready, or choose something else from the shop or
          courses.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/shop"
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 text-center"
          >
            Back to shop
          </Link>
          <Link
            href="/courses"
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 text-center"
          >
            Browse courses
          </Link>
        </div>
      </div>
    </div>
  );
}
