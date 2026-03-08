"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { signIn, getProviders, type ClientSafeProvider } from "next-auth/react";

export default function RegisterPage() {
  const [providers, setProviders] = useState<Record<string, ClientSafeProvider> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getProviders()
      .then((p) => {
        setProviders(p ?? null);
      })
      .catch(() => {
        setError("We couldn't load registration options. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const providerList = providers ? Object.values(providers) : [];
  const hasProviders = providerList.length > 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white flex flex-col">
      <header className="px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-lg font-semibold text-gray-900 hover:text-gray-700"
          >
            <span>MonAlo</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
        <div className="w-full max-w-sm space-y-8">
          <div className="text-center">
            <h1 className="text-2xl font-semibold text-gray-900">Create your account</h1>
            <p className="mt-2 text-sm text-gray-600">
              Get started with MonAlo. Choose a way to create your account.
            </p>
          </div>

          {loading ? (
            <p className="text-center text-sm text-gray-500">Loading…</p>
          ) : error ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
              <p className="font-medium">We ran into a small issue</p>
              <p className="mt-1">{error}</p>
              <Link href="/" className="mt-3 inline-block text-amber-700 underline">
                Back to home
              </Link>
            </div>
          ) : !hasProviders ? (
            <div className="rounded-xl border border-gray-200 bg-white p-6 text-center">
              <p className="text-sm font-medium text-gray-900">Registration is not configured</p>
              <p className="mt-2 text-sm text-gray-600">
                Add at least one sign-in method in your environment variables to allow new accounts.
              </p>
              <ul className="mt-3 list-inside list-disc text-left text-xs text-gray-600">
                <li>Email: <code className="rounded bg-gray-100 px-1">EMAIL_SERVER</code> and <code className="rounded bg-gray-100 px-1">EMAIL_FROM</code></li>
                <li>Google: <code className="rounded bg-gray-100 px-1">GOOGLE_CLIENT_ID</code> and <code className="rounded bg-gray-100 px-1">GOOGLE_CLIENT_SECRET</code></li>
              </ul>
              <Link
                href="/"
                className="mt-6 inline-block rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
              >
                Back to home
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {providerList.map((provider) => (
                <button
                  key={provider.id}
                  type="button"
                  onClick={() => signIn(provider.id, { callbackUrl: "/dashboard" })}
                  className="w-full rounded-full border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                >
                  Sign up with {provider.name}
                </button>
              ))}
              <p className="text-center text-xs text-gray-500">
                Already have an account?{" "}
                <Link href="/auth/signin" className="font-medium underline hover:text-gray-700">
                  Sign in
                </Link>
              </p>
              <p className="text-center text-xs text-gray-500">
                <Link href="/" className="underline hover:text-gray-700">
                  Back to home
                </Link>
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
