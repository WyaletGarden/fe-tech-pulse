import Link from "next/link";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/market", label: "Market" },
  { href: "/search", label: "Search" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:py-10">
        <div className="max-w-xl">
          <Link
            href="/"
            className="text-lg font-bold tracking-tight text-blue-700 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            TechPulse
          </Link>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Technology news and market insights to help you stay informed.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-slate-600">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-sm transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="text-sm text-slate-500">
          © {year} TechPulse. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
