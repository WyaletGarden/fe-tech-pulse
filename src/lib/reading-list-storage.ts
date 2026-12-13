import { isPost } from "./api/post-validation.ts";
import type { Post } from "@/types/post";

export const READING_LIST_STORAGE_KEY = "techpulse_saved_posts";
export const LEGACY_READING_LIST_STORAGE_KEY = "techpulse-reading-list";

export type BookmarkParseResult =
  | { kind: "missing" }
  | { kind: "valid"; bookmarks: Post[]; discardedItems: number }
  | { kind: "corrupt"; reason: "invalid-json" | "invalid-shape" | "no-valid-items" };

export type PersistenceStatus =
  | "loading"
  | "available"
  | "memory-only"
  | "recovery-required"
  | "saved-with-warning";

export interface BookmarkStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export interface ReadingListLoadResult {
  bookmarks: Post[];
  persistenceStatus: Exclude<PersistenceStatus, "loading">;
  canPersist: boolean;
}

export interface ReadingListResetResult {
  persistenceStatus: "available" | "memory-only" | "recovery-required" | "saved-with-warning";
  canPersist: boolean;
  written: boolean;
}

export function parseStoredBookmarks(raw: string | null): BookmarkParseResult {
  if (raw === null) {
    return { kind: "missing" };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return { kind: "corrupt", reason: "invalid-json" };
  }

  if (!Array.isArray(parsed)) {
    return { kind: "corrupt", reason: "invalid-shape" };
  }

  if (parsed.length === 0) {
    return { kind: "valid", bookmarks: [], discardedItems: 0 };
  }

  const seenIds = new Set<number>();
  const bookmarks: Post[] = [];
  let discardedItems = 0;

  const parsedItems: unknown[] = parsed;
  for (const item of parsedItems) {
    if (!isPost(item) || seenIds.has(item.id)) {
      discardedItems += 1;
      continue;
    }

    seenIds.add(item.id);
    bookmarks.push(item);
  }

  if (bookmarks.length === 0) {
    return { kind: "corrupt", reason: "no-valid-items" };
  }

  return { kind: "valid", bookmarks, discardedItems };
}

function recoveryRequired(): ReadingListLoadResult {
  return {
    bookmarks: [],
    persistenceStatus: "recovery-required",
    canPersist: false,
  };
}

function memoryOnly(bookmarks: Post[] = []): ReadingListLoadResult {
  return {
    bookmarks,
    persistenceStatus: "memory-only",
    canPersist: false,
  };
}

export function loadReadingList(storage: BookmarkStorage): ReadingListLoadResult {
  let currentRaw: string | null;
  try {
    currentRaw = storage.getItem(READING_LIST_STORAGE_KEY);
  } catch {
    return memoryOnly();
  }

  const current = parseStoredBookmarks(currentRaw);
  if (current.kind === "valid") {
    try {
      storage.removeItem(LEGACY_READING_LIST_STORAGE_KEY);
      return {
        bookmarks: current.bookmarks,
        persistenceStatus: "available",
        canPersist: true,
      };
    } catch {
      return {
        bookmarks: current.bookmarks,
        persistenceStatus: "saved-with-warning",
        canPersist: true,
      };
    }
  }

  let legacyRaw: string | null;
  try {
    legacyRaw = storage.getItem(LEGACY_READING_LIST_STORAGE_KEY);
  } catch {
    return memoryOnly();
  }

  const legacy = parseStoredBookmarks(legacyRaw);
  if (legacy.kind === "valid") {
    try {
      storage.setItem(
        READING_LIST_STORAGE_KEY,
        JSON.stringify(legacy.bookmarks)
      );
    } catch {
      return memoryOnly(legacy.bookmarks);
    }

    try {
      storage.removeItem(LEGACY_READING_LIST_STORAGE_KEY);
      return {
        bookmarks: legacy.bookmarks,
        persistenceStatus: "available",
        canPersist: true,
      };
    } catch {
      return {
        bookmarks: legacy.bookmarks,
        persistenceStatus: "saved-with-warning",
        canPersist: true,
      };
    }
  }

  if (current.kind === "missing" && legacy.kind === "missing") {
    return {
      bookmarks: [],
      persistenceStatus: "available",
      canPersist: true,
    };
  }

  return recoveryRequired();
}

export function resetStoredReadingList(
  storage: BookmarkStorage
): ReadingListResetResult {
  try {
    storage.setItem(READING_LIST_STORAGE_KEY, "[]");
  } catch {
    return {
      persistenceStatus: "recovery-required",
      canPersist: false,
      written: false,
    };
  }

  try {
    storage.removeItem(LEGACY_READING_LIST_STORAGE_KEY);
    return {
      persistenceStatus: "available",
      canPersist: true,
      written: true,
    };
  } catch {
    return {
      persistenceStatus: "saved-with-warning",
      canPersist: true,
      written: true,
    };
  }
}
