"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

const errorMessages: Record<string, string> = {
  Configuration:
    "There is a problem with the server configuration. Check that EMAIL_SERVER/EMAIL_FROM or Google OAuth env vars are set, and that NEXTAUTH_URL is correct (use http://localhost:3000 when running locally).",
  AccessDenied: "Access denied. You do not have permission to sign in.",
  Verification:
    "The sign-in link is invalid or has expired. Please request a new one.",
  Default: "Something went wrong during sign-in. Please try again.",
};

function ErrorContent() {
  const searchParams = useSearchParams();
  const error = searchParams.get("error") ?? "Default";
  const message = errorMessages[error] ?? errorMessages.Default;

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white flex flex-col">
      <header className="px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-lg font-semibold text-gray-900 hover:text-gray-700"
          >
            MonAlo
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="w-full max-w-md space-y-6">
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
            <h1 className="text-lg font-semibold text-amber-900">Something went wrong</h1>
            <p className="mt-2 text-sm text-amber-800">{message}</p>
            <p className="mt-3 text-xs text-amber-700">
              Reference: <code className="rounded bg-amber-100 px-1">{error}</code>
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <Link
              href="/auth/signin"
              className="rounded-full border border-gray-300 bg-white px-4 py-3 text-center text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Try again
            </Link>
            <Link
              href="/"
              className="rounded-full bg-gray-900 px-4 py-3 text-center text-sm font-medium text-white hover:bg-gray-800"
            >
              Back to home
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function AuthErrorPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white flex items-center justify-center">
          <p className="text-sm text-gray-500">Loading…</p>
        </div>
      }
    >
      <ErrorContent />
    </Suspense>
  );
}
