"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/market", label: "Market" },
  { href: "/search", label: "Search" },
];

export default function NavLinks() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary navigation"
      className="col-span-2 row-start-2 -mx-6 mt-2 flex items-center justify-center gap-6 border-t border-outline-variant px-6 pt-2 md:col-span-1 md:col-start-2 md:row-start-1 md:mx-0 md:mt-0 md:border-0 md:px-0 md:pt-0"
    >
      {navLinks.map(({ href, label }) => {
        const active = pathname === href;

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`border-b-2 px-1 py-1 text-label-md transition-colors focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              active
                ? "border-primary font-semibold text-primary"
                : "border-transparent text-on-surface-variant hover:text-on-surface"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
