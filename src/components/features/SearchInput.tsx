"use client";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchInput({ value, onChange }: SearchInputProps) {
  return (
    <div className="w-full">
      <label
        htmlFor="article-search"
        className="mb-2 block text-sm font-semibold text-gray-700"
      >
        Search articles
      </label>
      <div className="flex min-w-0 items-center gap-2 rounded-xl border border-gray-300 bg-white px-4 shadow-sm transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-5 w-5 shrink-0 text-gray-400"
        >
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path strokeLinecap="round" d="m16 16 4.5 4.5" />
        </svg>
        <input
          id="article-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.currentTarget.value)}
          placeholder="Search technology, science, and more..."
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent py-4 text-base text-gray-900 outline-none placeholder:text-gray-400 focus-visible:outline-none"
        />
        {value.length > 0 && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Clear search"
            className="shrink-0 rounded-md px-2 py-1 text-sm font-medium text-gray-500 hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
