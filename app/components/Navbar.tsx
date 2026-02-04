"use client";

import Link from "next/link";
import { useEffect, useId, useState } from "react";
import { signIn, signOut, useSession } from "next-auth/react";

const navLinks = [
  { href: "/courses", label: "Browse Courses" },
  { href: "/shop", label: "Shop" }
];

export default function Navbar() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const userLabel = session?.user?.name ?? session?.user?.email ?? "Account";

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-semibold text-slate-900">
          Monalo
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-slate-900">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/courses"
            className="rounded-md bg-slate-900 px-4 py-2 text-xs font-medium text-white"
          >
            Browse Courses
          </Link>

          {session ? (
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span className="max-w-[160px] truncate">{userLabel}</span>
              <button
                type="button"
                onClick={() => signOut()}
                className="rounded-md border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:text-slate-900"
              >
                Sign out
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => signIn()}
              className="text-xs font-medium text-slate-700 hover:text-slate-900"
            >
              Sign in
            </button>
          )}
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          {session ? (
            <button
              type="button"
              onClick={() => signOut()}
              className="rounded-md border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700"
            >
              Sign out
            </button>
          ) : (
            <button
              type="button"
              onClick={() => signIn()}
              className="text-xs font-medium text-slate-700"
            >
              Sign in
            </button>
          )}

          <button
            type="button"
            aria-controls={menuId}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((prev) => !prev)}
            className="rounded-md border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700"
          >
            Menu
          </button>
        </div>
      </div>

      {isOpen && (
        <div id={menuId} className="border-t border-slate-200 bg-white md:hidden">
          <nav className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-6 text-sm text-slate-600">
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block text-slate-700 hover:text-slate-900"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/courses"
              className="inline-flex w-fit rounded-md bg-slate-900 px-4 py-2 text-xs font-medium text-white"
              onClick={() => setIsOpen(false)}
            >
              Browse Courses
            </Link>
            {session && (
              <span className="text-xs text-slate-500">
                Signed in as {userLabel}
              </span>
            )}
          </nav>
        </div>
      )}
    </header>
  );
}
