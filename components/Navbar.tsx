"use client";

import Link from "next/link";
import { Fragment } from "react";
import { signIn, signOut, useSession } from "next-auth/react";
import { Disclosure, Menu, Transition } from "@headlessui/react";

const navLinks = [
  { href: "/courses", label: "Browse Courses" },
  { href: "/shop", label: "Shop" }
];

export default function Navbar() {
  const { data: session } = useSession();
  const userLabel = session?.user?.name ?? session?.user?.email ?? "Account";
  const userInitial = userLabel.charAt(0).toUpperCase();

  return (
    <Disclosure as="header" className="border-b border-slate-200 bg-white/80 backdrop-blur">
      {({ open }) => (
        <>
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
                className="rounded-full bg-slate-900 px-5 py-2 text-xs font-medium text-white shadow-sm"
              >
                Browse Courses
              </Link>

              {session ? (
                <Menu as="div" className="relative">
                  <Menu.Button className="flex items-center gap-2 rounded-full border border-slate-200 px-2.5 py-2 text-xs font-medium text-slate-700">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-[10px] font-semibold text-white">
                      {userInitial}
                    </span>
                    <span className="max-w-[140px] truncate">{userLabel}</span>
                  </Menu.Button>
                  <Transition
                    as={Fragment}
                    enter="transition ease-out duration-150"
                    enterFrom="opacity-0 translate-y-1"
                    enterTo="opacity-100 translate-y-0"
                    leave="transition ease-in duration-100"
                    leaveFrom="opacity-100 translate-y-0"
                    leaveTo="opacity-0 translate-y-1"
                  >
                    <Menu.Items className="absolute right-0 mt-2 w-48 rounded-2xl border border-slate-200 bg-white p-2 text-sm shadow-lg">
                      <div className="px-3 py-2 text-xs text-slate-500">
                        Signed in as
                        <span className="block truncate text-slate-900">
                          {userLabel}
                        </span>
                      </div>
                      <Menu.Item>
                        {({ active }) => (
                          <button
                            type="button"
                            onClick={() => signOut()}
                            className={`w-full rounded-xl px-3 py-2 text-left text-xs font-medium ${
                              active
                                ? "bg-slate-900 text-white"
                                : "text-slate-700"
                            }`}
                          >
                            Sign out
                          </button>
                        )}
                      </Menu.Item>
                    </Menu.Items>
                  </Transition>
                </Menu>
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
              <Disclosure.Button
                className="inline-flex items-center justify-center rounded-full border border-slate-200 p-2 text-slate-700"
                aria-label="Toggle navigation"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {open ? (
                    <path d="M18 6 6 18M6 6l12 12" />
                  ) : (
                    <path d="M4 6h16M4 12h16M4 18h16" />
                  )}
                </svg>
              </Disclosure.Button>
            </div>
          </div>

          <Disclosure.Panel className="border-t border-slate-200 bg-white md:hidden">
            <nav className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-6 py-6 text-sm text-slate-600">
              <ul className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="block text-slate-700">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/courses"
                className="inline-flex w-fit rounded-full bg-slate-900 px-5 py-2 text-xs font-medium text-white"
              >
                Browse Courses
              </Link>
              {session ? (
                <div className="rounded-2xl border border-slate-200 p-3 text-xs text-slate-500">
                  <span className="block text-slate-900">{userLabel}</span>
                  <button
                    type="button"
                    onClick={() => signOut()}
                    className="mt-2 w-full rounded-xl bg-slate-900 px-3 py-2 text-xs font-medium text-white"
                  >
                    Sign out
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => signIn()}
                  className="w-fit text-xs font-medium text-slate-700"
                >
                  Sign in
                </button>
              )}
            </nav>
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  );
}
