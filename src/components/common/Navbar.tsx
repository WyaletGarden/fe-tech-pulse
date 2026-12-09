import Link from "next/link";
import BookmarkDrawer from "@/components/features/BookmarkDrawer";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/market", label: "Market" },
  { href: "/search", label: "Search" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4"
      >
        <Link
          href="/"
          className="text-2xl font-bold text-blue-600"
        >
          TechPulse
        </Link>

        <div className="order-3 flex w-full items-center justify-center gap-6 sm:order-none sm:w-auto">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition-colors hover:text-blue-600"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <BookmarkDrawer />
      </nav>
    </header>
  );
}
