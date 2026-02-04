const footerLinks = [
  {
    title: "Explore",
    items: [
      { label: "Browse Courses", href: "/courses" },
      { label: "Shop Kits", href: "/shop" },
      { label: "Featured", href: "/landing" }
    ]
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/careers" }
    ]
  },
  {
    title: "Support",
    items: [
      { label: "Help Center", href: "/help" },
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" }
    ]
  }
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 py-12 md:grid-cols-[2fr_3fr]">
        <div className="space-y-3">
          <p className="text-lg font-semibold text-slate-900">Monalo</p>
          <p className="text-sm text-slate-500">
            Thoughtful art & craft lessons, curated kits, and a calm place to
            learn at your pace.
          </p>
          <p className="text-sm text-slate-500">Made with care.</p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {footerLinks.map((group) => (
            <div key={group.title} className="space-y-3 text-sm">
              <p className="font-medium text-slate-900">{group.title}</p>
              <ul className="space-y-2 text-slate-500">
                {group.items.map((item) => (
                  <li key={item.label}>
                    <a href={item.href} className="hover:text-slate-900">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Monalo. All rights reserved.</p>
          <span>Crafted for curious makers.</span>
        </div>
      </div>
    </footer>
  );
}
