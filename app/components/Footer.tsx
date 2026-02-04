export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 text-sm text-slate-500">
        <p>© {new Date().getFullYear()} Monalo. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <span>Made with care.</span>
        </div>
      </div>
    </footer>
  );
}
