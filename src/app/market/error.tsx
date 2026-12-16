"use client";

import MarketErrorState from "@/components/features/MarketErrorState";

interface MarketErrorProps {
  error: Error & { digest?: string };
  retry: () => void;
}

export default function MarketError({ retry }: MarketErrorProps) {
  return <MarketErrorState onRetry={retry} />;
}
