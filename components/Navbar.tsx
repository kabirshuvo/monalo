"use client";

import Link from "next/link";
import { Fragment } from "react";
import { signOut, useSession } from "next-auth/react";
import { Disclosure, Menu, Transition } from "@headlessui/react";

const navLinks = [
  { href: "/courses", label: "Courses" },
  { href: "/shop", label: "Shop" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/dashboard", label: "Dashboard" },
];

export default function Navbar() {
  const { data: session } = useSession();
  const userLabel = session?.user?.name ?? session?.user?.email ?? "Account";
  const userInitial = userLabel.charAt(0).toUpperCase();

  return (
    <Disclosure as="header" className="border-b border-slate-200 bg-white/80 backdrop-blur">
      {({ open }) => (
        <>
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
            <Link href="/" className="text-lg font-semibold text-slate-900">
              MonAlo
            </Link>

            <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
              <ul className="flex items-center gap-5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-slate-900">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>

              {session ? (
                <Menu as="div" className="relative">
                  <Menu.Button className="flex items-center gap-2 rounded-full border border-slate-200 px-2.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-[10px] font-semibold text-white">
                      {userInitial}
                    </span>
                    <span className="max-w-[120px] truncate">{userLabel}</span>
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
                    <Menu.Items className="absolute right-0 z-10 mt-2 w-48 rounded-xl border border-slate-200 bg-white p-2 shadow-lg focus:outline-none">
                      <div className="px-3 py-2 text-xs text-slate-500">
                        Signed in as
                        <span className="block truncate font-medium text-slate-900">
                          {userLabel}
                        </span>
                      </div>
                      <Menu.Item>
                        {({ active }) => (
                          <Link
                            href="/dashboard"
                            className={`block rounded-lg px-3 py-2 text-sm ${
                              active ? "bg-slate-100 text-slate-900" : "text-slate-700"
                            }`}
                          >
                            Dashboard
                          </Link>
                        )}
                      </Menu.Item>
                      <Menu.Item>
                        {({ active }) => (
                          <button
                            type="button"
                            onClick={() => signOut()}
                            className={`block w-full rounded-lg px-3 py-2 text-left text-sm ${
                              active ? "bg-slate-100 text-slate-900" : "text-slate-700"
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
                <div className="flex items-center gap-2">
                  <Link
                    href="/auth/signin"
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/auth/register"
                    className="rounded-full bg-slate-900 px-4 py-2 text-xs font-medium text-white hover:bg-slate-800"
                  >
                    Get started
                  </Link>
                </div>
              )}
            </nav>

            <div className="flex items-center gap-2 md:hidden">
              <Disclosure.Button
                className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2.5 text-slate-700 hover:bg-slate-50"
                aria-label="Open menu"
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
            <nav className="mx-auto flex w-full max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
              <ul className="flex flex-col gap-0.5">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block rounded-lg px-4 py-3 text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-2 border-t border-slate-100 pt-3">
                {session ? (
                  <>
                    <p className="px-4 py-1 text-xs text-slate-500">
                      Signed in as {userLabel}
                    </p>
                    <Link
                      href="/dashboard"
                      className="block rounded-lg px-4 py-3 text-slate-700 hover:bg-slate-50"
                    >
                      Dashboard
                    </Link>
                    <button
                      type="button"
                      onClick={() => signOut()}
                      className="block w-full rounded-lg px-4 py-3 text-left text-slate-700 hover:bg-slate-50"
                    >
                      Sign out
                    </button>
                  </>
                ) : (
                  <div className="flex flex-col gap-2">
                    <Link
                      href="/auth/signin"
                      className="block rounded-lg border border-slate-200 px-4 py-3 text-center text-sm font-medium text-slate-700 hover:bg-slate-50"
                    >
                      Sign in
                    </Link>
                    <Link
                      href="/auth/register"
                      className="block rounded-lg bg-slate-900 px-4 py-3 text-center text-sm font-medium text-white hover:bg-slate-800"
                    >
                      Get started
                    </Link>
                  </div>
                )}
              </div>
            </nav>
          </Disclosure.Panel>
        </>
      )}
    </Disclosure>
  );
}
