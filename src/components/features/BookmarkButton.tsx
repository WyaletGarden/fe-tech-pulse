"use client";

import { useReadingList } from "@/context/ReadingListContext";
import type { Post } from "@/types/post";
import Icon from "@/components/ui/Icon";

interface BookmarkButtonProps {
  post: Post;
  size?: "sm" | "lg";
}

const sizeStyles = {
  sm: {
    button: "gap-2 rounded-button p-1.5",
    icon: "h-[18px] w-[18px]",
    label: "sr-only",
  },
  lg: {
    button: "gap-space-sm rounded-button px-space-md py-space-sm",
    icon: "h-5 w-5",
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
      className={`inline-flex shrink-0 items-center justify-center border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 ${bookmarked ? "border-primary bg-primary-container text-on-primary" : "border-outline-variant text-on-surface-variant hover:border-outline hover:bg-surface-container-low hover:text-on-surface"} ${styles.button}`}
    >
      <Icon name="bookmark" className={styles.icon} />
      <span className={styles.label}>
        {bookmarked ? "Saved" : "Save article"}
      </span>
    </button>
  );
}
