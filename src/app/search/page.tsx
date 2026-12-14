"use client";

import { useState } from "react";
import SearchInput from "@/components/features/SearchInput";
import SearchResults from "@/components/features/SearchResults";
import SkeletonCard from "@/components/ui/SkeletonCard";
import Icon from "@/components/ui/Icon";
import { useDebounce } from "@/hooks/useDebounce";

export default function SearchPage() {
  const [input, setInput] = useState({ value: "" });
  const debouncedInput = useDebounce(input, 400);
  const keyword = input.value.trim();
  const debouncedKeyword = debouncedInput.value.trim();
  const isDebouncing = input !== debouncedInput;

  return (
    <div className="mx-auto w-full max-w-[1200px] space-y-space-xl">
      <header className="max-w-3xl">
        <p className="text-label-sm font-semibold uppercase text-primary">
          TechPulse Discover
        </p>
        <h1 className="mt-space-xs text-headline-lg-mobile text-on-surface sm:text-headline-lg">
          Search Articles
        </h1>
        <p className="mt-space-sm text-body-md text-on-surface-variant">
          Find stories across technology, science, and business.
        </p>
      </header>

      <SearchInput
        value={input.value}
        onChange={(value) => setInput({ value })}
      />

      {!keyword ? (
        <div className="flex flex-col items-center rounded-card border border-outline-variant bg-surface-container-lowest px-space-lg py-10 text-center">
          <Icon name="search" className="mb-space-md h-8 w-8 text-outline" />
          <p role="status" className="text-body-md text-on-surface-variant">
            Enter a keyword to discover articles.
          </p>
        </div>
      ) : isDebouncing ? (
        <div aria-busy="true">
          <p role="status" className="mb-space-md text-body-sm text-on-surface-variant">
            Waiting to search…
          </p>
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        </div>
      ) : (
        <SearchResults key={debouncedInput.value} keyword={debouncedKeyword} />
      )}
    </div>
  );
}