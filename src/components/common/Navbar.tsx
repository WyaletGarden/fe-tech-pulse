import Link from "next/link";
import BookmarkDrawer from "@/components/features/BookmarkDrawer";
import NavLinks from "@/components/common/NavLinks";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant bg-surface-container-lowest">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-[1fr_auto] items-center gap-x-4 px-6 py-2 md:min-h-16 md:grid-cols-[1fr_auto_1fr] md:py-0">
        <Link
          href="/"
          className="text-2xl font-bold tracking-tight text-on-surface focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          TechPulse
        </Link>
        <NavLinks />
        <div className="col-start-2 row-start-1 justify-self-end md:col-start-3">
          <BookmarkDrawer />
        </div>
      </div>
    </header>
  );
}
