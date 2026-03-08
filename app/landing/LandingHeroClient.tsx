"use client";

import React, { useEffect, useState } from "react";
import welcomeMessages from "../../welcomeMessages.json";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LandingHeroClient() {
  const { data: session, status } = useSession();
  const isAuthenticated = status === "authenticated";
  const router = useRouter();

  // Set welcome only after mount so server and client render the same (avoids hydration mismatch)
  const [welcome, setWelcome] = useState<string | null>(null);
  useEffect(() => {
    try {
      if (!Array.isArray(welcomeMessages) || welcomeMessages.length === 0) return;
      const message =
        welcomeMessages[Math.floor(Math.random() * welcomeMessages.length)];
      setWelcome(message);
    } catch {
      // ignore
    }
  }, []);

  const getDashboardPath = () => {
    const role = session?.user?.role
    if (!role) return '/dashboard'
    return `/dashboard/${role.toLowerCase()}`
  }

  if (isAuthenticated) {
    return (
      <div className="max-w-3xl w-full space-y-8 text-center">
        <h2 className="text-4xl font-medium text-gray-900">Welcome back</h2>
        <p className="text-lg text-gray-600">Continue where you left off.</p>
        <div className="pt-6">
          <button
            type="button"
            onClick={() => router.push(getDashboardPath())}
            className="px-8 py-3 bg-blue-600 text-white rounded-md cursor-pointer"
          >
            Continue to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl w-full space-y-12 lg:space-y-16">
      {/* Hero Headline & Subtext */}
      <div className="space-y-8 text-center">
        <h2 className="text-5xl sm:text-6xl lg:text-7xl font-light text-gray-900 leading-tight tracking-tight">
          A calm place to learn, create, and grow.
        </h2>
        <p className="text-xl sm:text-2xl text-gray-600 leading-relaxed font-normal max-w-2xl mx-auto">
          MonAlo is a quiet digital space for learning, craft, and thoughtful work — built to feel human, not hurried.
        </p>
        {welcome && (
          <p className="mt-4 text-md text-gray-700 italic max-w-2xl mx-auto">{welcome}</p>
        )}
      </div>

      {/* Primary CTA + Secondary CTA */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-4 pt-8">
        <Link
          href="/home"
          className="w-full sm:w-auto inline-flex items-center justify-center rounded-full bg-gray-900 px-8 py-3 text-base font-medium text-white hover:bg-gray-800 transition-colors cursor-pointer"
        >
          Explore MonAlo
        </Link>
        <Link
          href="/how-it-works"
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-8 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors cursor-pointer"
        >
          Learn how it works
          <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  )
}
