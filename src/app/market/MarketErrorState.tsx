"use client";

import { useRouter } from "next/navigation";
import Icon from "@/components/ui/Icon";

interface MarketErrorStateProps {
  onRetry?: () => void;
}

export default function MarketErrorState({ onRetry }: MarketErrorStateProps) {
  const router = useRouter();
  const retry = onRetry ?? (() => router.refresh());

  return (
    <section
      aria-labelledby="market-error-title"
      aria-live="assertive"
      className="mx-auto flex min-h-[40vh] w-full max-w-3xl flex-col items-center justify-center rounded-card border border-outline-variant bg-surface-container-lowest px-space-lg py-12 text-center"
    >
      <span className="mb-space-md flex h-10 w-10 items-center justify-center rounded-button border border-outline-variant bg-error-container/50 text-error">
        <Icon name="warning" className="h-[22px] w-[22px]" />
      </span>
      <p className="text-label-sm font-semibold uppercase text-error">Market data error</p>
      <h1 id="market-error-title" className="mt-space-xs text-headline-md text-on-surface">
        Unable to load market data
      </h1>
      <p className="mt-space-sm max-w-xl text-body-sm text-on-surface-variant">
        Market information is temporarily unavailable. Please try again in a moment.
      </p>
      <button
        type="button"
        onClick={retry}
        className="mt-space-lg inline-flex min-h-11 items-center gap-space-sm rounded-button bg-primary-container px-space-md text-label-md font-semibold text-on-primary transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        Try again
      </button>
    </section>
  );
}