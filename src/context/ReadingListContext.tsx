"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";

import type { Post } from "@/types/post";

interface ReadingListContextType {
  bookmarks: Post[];
  addBookmark: (post: Post) => void;
  removeBookmark: (id: number) => void;
  toggleBookmark: (post: Post) => void;
  clearAllBookmarks: () => void;
  isBookmarked: (id: number) => boolean;
  isHydrated: boolean;
}

const ReadingListContext =
  createContext<ReadingListContextType | undefined>(
    undefined
  );

const STORAGE_KEY = "techpulse_saved_posts";
const LEGACY_STORAGE_KEY = "techpulse-reading-list";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isNonNegativeInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === "number" && Number.isSafeInteger(value) && value > 0;
}

function isValidPost(value: unknown): value is Post {
  if (!isRecord(value) || !isRecord(value.reactions)) {
    return false;
  }

  return (
    isPositiveInteger(value.id) &&
    typeof value.title === "string" &&
    typeof value.body === "string" &&
    Array.isArray(value.tags) &&
    value.tags.every((tag: unknown) => typeof tag === "string") &&
    isNonNegativeInteger(value.reactions.likes) &&
    isNonNegativeInteger(value.reactions.dislikes) &&
    isNonNegativeInteger(value.views) &&
    isPositiveInteger(value.userId)
  );
}

function parseBookmarks(value: string | null): Post[] {
  if (value === null) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(value);
    if (!Array.isArray(parsed)) {
      return [];
    }

    const seenIds = new Set<number>();
    return parsed.filter((item: unknown): item is Post => {
      if (!isValidPost(item) || seenIds.has(item.id)) {
        return false;
      }

      seenIds.add(item.id);
      return true;
    });
  } catch {
    return [];
  }
}

export function ReadingListProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [bookmarks, setBookmarks] = useState<Post[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [storageReady, setStorageReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);

      if (stored !== null) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- Restore persisted browser state after mount
        setBookmarks(parseBookmarks(stored));
      } else {
        const legacyStored = window.localStorage.getItem(LEGACY_STORAGE_KEY);
        if (legacyStored !== null) {
          setBookmarks(parseBookmarks(legacyStored));
        }
      }
      setStorageReady(true);
    } catch (error) {
      console.error("Failed to load bookmarks:", error);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated || !storageReady) return;

    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(bookmarks)
      );
      window.localStorage.removeItem(LEGACY_STORAGE_KEY);
    } catch (error) {
      console.error("Failed to save bookmarks:", error);
    }
  }, [bookmarks, isHydrated, storageReady]);

  const addBookmark = (post: Post) => {
    setBookmarks((prev) => {
      if (prev.some((item) => item.id === post.id)) {
        return prev;
      }

      return [...prev, post];
    });
  };

  const removeBookmark = (id: number) => {
    setBookmarks((prev) =>
      prev.filter((post) => post.id !== id)
    );
  };

  const toggleBookmark = (post: Post) => {
    setBookmarks((prev) =>
      prev.some((item) => item.id === post.id)
        ? prev.filter((item) => item.id !== post.id)
        : [...prev, post]
    );
  };

  const clearAllBookmarks = () => {
    if (!isHydrated || bookmarks.length === 0) {
      return;
    }

    setBookmarks([]);
  };

  const isBookmarked = (id: number): boolean => {
    return bookmarks.some((post) => post.id === id);
  };

  return (
    <ReadingListContext.Provider
      value={{
        bookmarks,
        addBookmark,
        removeBookmark,
        toggleBookmark,
        clearAllBookmarks,
        isBookmarked,
        isHydrated,
      }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  const context = useContext(ReadingListContext);

  if (context === undefined) {
    throw new Error(
      "useReadingList must be used within ReadingListProvider"
    );
  }

  return context;
}
