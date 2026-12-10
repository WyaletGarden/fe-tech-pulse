"use client";

import { useReadingList } from "@/context/ReadingListContext";
import type { Post } from "@/types/post";

interface BookmarkButtonProps {
  post: Post;
  size?: "sm" | "lg";
}

const sizeStyles = {
  sm: {
    button: "gap-2 rounded-md p-2",
    icon: "h-5 w-5",
    label: "sr-only",
  },
  lg: {
    button: "gap-2.5 rounded-lg px-4 py-3",
    icon: "h-6 w-6",
    label: "text-sm font-semibold",
  },
} satisfies Record<NonNullable<BookmarkButtonProps["size"]>, {
  button: string;
  icon: string;
  label: string;
}>;

export default function BookmarkButton({
  post,
  size = "sm",
}: BookmarkButtonProps) {
  const { isBookmarked, isHydrated, toggleBookmark } = useReadingList();
  const bookmarked = isBookmarked(post.id);
  const styles = sizeStyles[size];

  return (
    <button
      type="button"
      onClick={() => toggleBookmark(post)}
      disabled={!isHydrated}
      aria-label={bookmarked ? "Remove bookmark" : "Add bookmark"}
      aria-pressed={bookmarked}
      className={`inline-flex shrink-0 items-center justify-center border border-gray-300 text-gray-600 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50 ${styles.button}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill={bookmarked ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth="1.8"
        className={styles.icon}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.75 4.75h10.5a1 1 0 0 1 1 1v14l-6.25-3.5-6.25 3.5v-14a1 1 0 0 1 1-1Z"
        />
      </svg>
      <span className={styles.label}>
        {bookmarked ? "Saved" : "Save article"}
      </span>
    </button>
  );
}
