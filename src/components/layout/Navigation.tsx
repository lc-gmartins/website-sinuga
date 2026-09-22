import Link from "next/link";

const NAV_LINKS = [
  { label: "CAPA", href: "/" },
  { label: "O PROJETO", href: "/editorial" },
  { label: "ACERVO", href: "/acervo" },
];

export default function Navigation() {
  return (
    <nav
      aria-label="Navegação Principal"
      className="w-full bg-parchment-50 border-y border-ink-900/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ul className="flex items-center justify-center gap-4 sm:gap-8 md:gap-12 py-1">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-flex items-center justify-center min-h-[44px] px-3 py-2 text-xs sm:text-sm font-sans font-semibold tracking-[0.2em] uppercase text-ink-800 transition-colors duration-150 hover:text-accent-600 focus:outline-none focus-visible:ring-1 focus-visible:ring-accent-600"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
