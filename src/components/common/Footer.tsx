import Link from "next/link";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/market", label: "Market" },
  { href: "/search", label: "Search" },
];

export default function Footer() {
  return (
    <footer className="mt-auto w-full border-t border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-space-md px-6 py-space-lg md:flex-row">
        <p className="text-body-sm text-on-surface-variant">
          © {new Date().getFullYear()} TechPulse. All rights reserved.
        </p>
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center justify-center gap-space-lg">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-sm text-label-md text-on-surface-variant transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

      </div>
    </footer>
  );
}
