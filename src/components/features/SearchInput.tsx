"use client";

import Icon from "@/components/ui/Icon";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <div role="search" className="flex w-full flex-col items-stretch gap-space-sm sm:flex-row sm:items-center">
      <label htmlFor="article-search" className="sr-only">
        Search articles
      </label>
      <div className="flex min-w-0 flex-1 items-center rounded-button border border-outline-variant bg-surface-container-lowest transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary-container/30">
        <Icon name="search" className="ml-space-md h-5 w-5 shrink-0 text-on-surface-variant" />
        <input
          id="article-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.currentTarget.value)}
          placeholder="Search articles..."
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent px-space-sm py-2.5 text-body-md text-on-surface outline-none placeholder:text-outline focus-visible:outline-none"
        />
      </div>
      {value.length > 0 && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="inline-flex min-h-11 shrink-0 items-center justify-center gap-space-xs rounded-button border border-outline-variant bg-surface-container-lowest px-space-md text-label-md text-on-surface transition-colors hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Icon name="close" className="h-4 w-4" />
          Clear Search
        </button>
      )}
    </div>
  );
}