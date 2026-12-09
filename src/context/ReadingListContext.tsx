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
  isBookmarked: (id: number) => boolean;
  isHydrated: boolean;
}

const ReadingListContext =
  createContext<ReadingListContextType | undefined>(
    undefined
  );

const STORAGE_KEY = "techpulse-reading-list";

export function ReadingListProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [bookmarks, setBookmarks] = useState<Post[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);

      if (stored) {
        const parsed = JSON.parse(stored);

        if (Array.isArray(parsed)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect -- Restore bookmarks after hydration
          setBookmarks(parsed);
        }
      }
    } catch (error) {
      console.error("Failed to load bookmarks:", error);
    } finally {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Mark storage initialization as complete
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(bookmarks)
      );
    } catch (error) {
      console.error("Failed to save bookmarks:", error);
    }
  }, [bookmarks, isHydrated]);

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