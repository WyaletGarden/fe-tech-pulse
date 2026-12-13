"use client";

import { useState } from "react";
import SearchInput from "@/components/features/SearchInput";
import SearchResults from "@/components/features/SearchResults";
import SkeletonCard from "@/components/ui/SkeletonCard";
import { useDebounce } from "@/hooks/useDebounce";

export default function SearchPage() {
  const [input, setInput] = useState({ value: "" });
  const debouncedInput = useDebounce(input, 400);
  const keyword = input.value.trim();
  const debouncedKeyword = debouncedInput.value.trim();
  const isDebouncing = input !== debouncedInput;

  return (
    <div className="space-y-8">
      <header className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
          TechPulse Discover
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-gray-950 sm:text-4xl">
          Search Articles
        </h1>
        <p className="mt-3 text-base leading-relaxed text-gray-600">
          Find stories across technology, science, business, and the ideas shaping what comes next.
        </p>
      </header>

      <SearchInput
        value={input.value}
        onChange={(value) => setInput({ value })}
      />

      {!keyword ? (
        <p className="rounded-xl border border-dashed border-gray-300 bg-white/70 px-6 py-10 text-center text-gray-600">
          Enter a keyword to discover articles.
        </p>
      ) : isDebouncing ? (
        <div aria-busy="true">
          <p role="status" className="mb-4 text-sm text-gray-600">
            Waiting to search…
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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
