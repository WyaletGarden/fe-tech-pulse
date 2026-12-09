"use client";

import { useReadingList } from "@/context/ReadingListContext";
import type { Post } from "@/types/post";

export default function BookmarkButton({ post }: { post: Post }) {
  const { isBookmarked, isHydrated, toggleBookmark } = useReadingList();
  const bookmarked = isBookmarked(post.id);

  return (
    <button
      type="button"
      onClick={() => toggleBookmark(post)}
      disabled={!isHydrated}
      aria-label={bookmarked ? "Remove bookmark" : "Add bookmark"}
      aria-pressed={bookmarked}
      className="rounded-md p-2 text-gray-500 transition-colors hover:bg-blue-50 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill={bookmarked ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-5 w-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.75 4.75h10.5a1 1 0 0 1 1 1v14l-6.25-3.5-6.25 3.5v-14a1 1 0 0 1 1-1Z"
        />
      </svg>
    </button>
  );
}