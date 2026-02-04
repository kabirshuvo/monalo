import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-lg font-semibold text-slate-900">
          Monalo
        </Link>
        <nav className="flex items-center gap-4 text-sm text-slate-600">
          <Link href="/courses" className="hover:text-slate-900">
            Courses
          </Link>
          <Link href="/shop" className="hover:text-slate-900">
            Shop
          </Link>
          <Link href="/dashboard" className="hover:text-slate-900">
            Dashboard
          </Link>
          <Link
            href="/api/auth/signin"
            className="rounded-md bg-slate-900 px-3 py-2 text-xs font-medium text-white"
          >
            Sign in
          </Link>
        </nav>
      </div>
    </header>
  );
}
