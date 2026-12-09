"use client";

import { useReadingList } from "@/context/ReadingListContext";
import type { Post } from "@/types/post";

const testPost: Post = {
  id: 1,
  title: "Test TechPulse",
  body: "This is a test post.",
  tags: ["technology"],
  reactions: {
    likes: 10,
    dislikes: 0,
  },
  views: 100,
  userId: 1,
};

export default function TestContextPage() {
  const {
    bookmarks,
    toggleBookmark,
    isBookmarked,
    isHydrated,
  } = useReadingList();

  return (
    <div className="space-y-4 p-8">
      <h1>Reading List Test</h1>

      <p>Hydrated: {String(isHydrated)}</p>

      <p>Bookmark count: {bookmarks.length}</p>

      <button
        disabled={!isHydrated}
        onClick={() => toggleBookmark(testPost)}
        className="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
      >
        {isBookmarked(testPost.id)
          ? "Remove Bookmark"
          : "Add Bookmark"}
      </button>

      <pre>
        {JSON.stringify(bookmarks, null, 2)}
      </pre>
    </div>
  );
}