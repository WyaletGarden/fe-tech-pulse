import Link from "next/link";
import Icon from "@/components/ui/Icon";

export default function PostNotFound() {
  return (
    <section className="mx-auto flex min-h-[50vh] w-full max-w-3xl flex-col items-center justify-center rounded-card border border-outline-variant bg-surface-container-lowest px-space-lg py-12 text-center">
      <span className="mb-space-md flex h-10 w-10 items-center justify-center rounded-button border border-outline-variant bg-surface-container-low text-on-surface-variant">
        <Icon name="search" className="h-[22px] w-[22px]" />
      </span>
      <p className="text-label-sm font-semibold uppercase text-outline">Error 404</p>
      <h1 className="mt-space-xs text-headline-md text-on-surface">
        Article Not Found
      </h1>
      <p className="mt-space-sm max-w-xl text-body-sm text-on-surface-variant">
        This article may have been removed or the address may be incorrect.
      </p>
      <Link
        href="/"
        className="mt-space-lg inline-flex min-h-11 items-center gap-space-sm rounded-button bg-primary-container px-space-md text-label-md font-semibold text-on-primary transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <Icon name="arrowLeft" className="h-[18px] w-[18px]" />
        Back to Home
      </Link>
    </section>
  );
}