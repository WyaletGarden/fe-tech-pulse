"use client";

import { useRouter } from "next/navigation";

interface MarketErrorStateProps {
  onRetry?: () => void;
}

export default function MarketErrorState({
  onRetry,
}: MarketErrorStateProps) {
  const router = useRouter();
  const retry = onRetry ?? (() => router.refresh());

  return (
    <section
      aria-labelledby="market-error-title"
      aria-live="assertive"
      className="mx-auto flex min-h-[40vh] w-full max-w-3xl flex-col items-center justify-center px-4 py-16 text-center"
    >
      <p className="text-sm font-bold uppercase tracking-[0.16em] text-rose-700">
        Market data error
      </p>
      <h1
        id="market-error-title"
        className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl"
      >
        Unable to load market data.
      </h1>
      <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
        Market information is temporarily unavailable. Please try again in a moment.
      </p>
      <button
        type="button"
        onClick={retry}
        className="mt-8 inline-flex min-h-11 items-center justify-center rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
      >
        Try again
      </button>
    </section>
  );
}
