"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import type { Post } from "@/types/post";
import {
  loadReadingList,
  resetStoredReadingList,
  READING_LIST_STORAGE_KEY,
  type PersistenceStatus,
} from "@/lib/reading-list-storage";

interface ReadingListContextType {
  bookmarks: Post[];
  addBookmark: (post: Post) => void;
  removeBookmark: (id: number) => void;
  toggleBookmark: (post: Post) => void;
  clearAllBookmarks: () => void;
  isBookmarked: (id: number) => boolean;
  isHydrated: boolean;
  persistenceStatus: PersistenceStatus;
  resetCorruptedStorage: () => void;
}

const ReadingListContext =
  createContext<ReadingListContextType | undefined>(undefined);

export function ReadingListProvider({ children }: { children: ReactNode }) {
  const [bookmarks, setBookmarks] = useState<Post[]>([]);
  const bookmarksRef = useRef<Post[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);
  const [canPersist, setCanPersist] = useState(false);
  const [persistenceStatus, setPersistenceStatus] =
    useState<PersistenceStatus>("loading");

  useEffect(() => {
    let result;
    try {
      result = loadReadingList(window.localStorage);
    } catch {
      result = {
        bookmarks: [],
        persistenceStatus: "memory-only" as const,
        canPersist: false,
      };
      console.error("Unable to read the saved reading list from browser storage.");
    }

    bookmarksRef.current = result.bookmarks;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- Restore persisted browser state after mount
    setBookmarks(result.bookmarks);
    setCanPersist(result.canPersist);
    setPersistenceStatus(result.persistenceStatus);
    setIsHydrated(true);
  }, []);

  const commitBookmarks = (nextBookmarks: Post[]) => {
    bookmarksRef.current = nextBookmarks;
    setBookmarks(nextBookmarks);

    if (!canPersist) return;

    try {
      window.localStorage.setItem(
        READING_LIST_STORAGE_KEY,
        JSON.stringify(nextBookmarks)
      );
    } catch {
      setPersistenceStatus("memory-only");
      console.error("Bookmarks could not be saved to browser storage.");
      return;
    }

    try {
      window.localStorage.removeItem("techpulse-reading-list");
      setPersistenceStatus("available");
    } catch {
      setPersistenceStatus("saved-with-warning");
      console.warn("Bookmarks were saved, but legacy storage cleanup failed.");
    }
  };

  const addBookmark = (post: Post) => {
    if (bookmarksRef.current.some((item) => item.id === post.id)) return;
    commitBookmarks([...bookmarksRef.current, post]);
  };

  const removeBookmark = (id: number) => {
    commitBookmarks(bookmarksRef.current.filter((post) => post.id !== id));
  };

  const toggleBookmark = (post: Post) => {
    const nextBookmarks = bookmarksRef.current.some((item) => item.id === post.id)
      ? bookmarksRef.current.filter((item) => item.id !== post.id)
      : [...bookmarksRef.current, post];
    commitBookmarks(nextBookmarks);
  };

  const clearAllBookmarks = () => {
    if (!isHydrated || bookmarksRef.current.length === 0) return;
    commitBookmarks([]);
  };

  const resetCorruptedStorage = () => {
    if (!isHydrated || persistenceStatus !== "recovery-required") return;

    const confirmed = window.confirm(
      "This will replace unreadable saved bookmark data with an empty list. Continue?"
    );
    if (!confirmed) return;

    let result;
    try {
      result = resetStoredReadingList(window.localStorage);
    } catch {
      setPersistenceStatus("recovery-required");
      console.error("Saved bookmark data could not be reset.");
      return;
    }

    if (!result.written) {
      setPersistenceStatus(result.persistenceStatus);
      setCanPersist(false);
      console.error("Saved bookmark data could not be reset.");
      return;
    }

    bookmarksRef.current = [];
    setBookmarks([]);
    setCanPersist(result.canPersist);
    setPersistenceStatus(result.persistenceStatus);
  };

  const isBookmarked = (id: number): boolean =>
    bookmarks.some((post) => post.id === id);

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
        persistenceStatus,
        resetCorruptedStorage,
      }}
    >
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  const context = useContext(ReadingListContext);

  if (context === undefined) {
    throw new Error("useReadingList must be used within ReadingListProvider");
  }

  return context;
}
