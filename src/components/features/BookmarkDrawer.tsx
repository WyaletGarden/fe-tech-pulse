"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useReadingList } from "@/context/ReadingListContext";
import Icon from "@/components/ui/Icon";

export default function BookmarkDrawer() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const {
    bookmarks,
    removeBookmark,
    clearAllBookmarks,
    isHydrated,
    persistenceStatus,
  } = useReadingList();

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const openDrawer = () => {
    if (!dialogRef.current || dialogRef.current.open) return;
    dialogRef.current.showModal();
    setIsOpen(true);
  };

  const closeDrawer = () => {
    if (dialogRef.current?.open) dialogRef.current.close();
    setIsOpen(false);
  };

  const persistenceLabel = {
    loading: "Checking local storage…",
    available: "Synced locally",
    "memory-only": "Saved for this session only",
    "recovery-required": "Saved data needs recovery",
    "saved-with-warning": "Saved locally; cleanup pending",
  }[persistenceStatus];

  return (
    <>
      <button
        type="button"
        onClick={openDrawer}
        disabled={!isHydrated}
        className="relative inline-flex h-10 w-10 items-center justify-center rounded-button text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label={`Open Reading List (${isHydrated ? bookmarks.length : 0} saved)`}
      >
        <Icon name="bookmark" className="h-[22px] w-[22px]" />
        <span className="absolute -right-1 -top-1 inline-flex min-h-[18px] min-w-[18px] items-center justify-center rounded-full bg-primary-container px-1 text-label-sm font-semibold tabular-nums text-on-primary">
          {isHydrated ? bookmarks.length : 0}
        </span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="reading-list-title"
        className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(100vw,420px)] max-w-none border-0 border-l border-outline-variant bg-surface-container-lowest p-0 text-on-surface backdrop:bg-on-background/30"
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDrawer();
        }}
      >
        <div className="flex h-full min-h-0 flex-col">
          <header className="flex shrink-0 items-center justify-between border-b border-outline-variant px-space-lg py-5">
            <div className="flex items-center gap-space-sm">
              <h2 id="reading-list-title" className="text-headline-sm text-on-surface">
                Reading List
              </h2>
              <span className="inline-flex min-h-6 min-w-6 items-center justify-center rounded-button bg-surface-container px-2 text-label-sm tabular-nums text-on-surface-variant">
                {bookmarks.length}
              </span>
            </div>
            <button
              type="button"
              onClick={closeDrawer}
              className="inline-flex h-9 w-9 items-center justify-center rounded-button text-on-surface-variant transition-colors hover:bg-surface-container-low hover:text-on-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              aria-label="Close Reading List"
            >
              <Icon name="close" className="h-5 w-5" />
            </button>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto">
            {bookmarks.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center px-space-lg py-12 text-center">
                <Icon name="bookmark" className="mb-space-md h-8 w-8 text-outline" />
                <p className="text-title-md text-on-surface">No saved articles</p>
                <p className="mt-1 text-body-sm text-on-surface-variant">
                  Bookmark stories from the feed to read them later.
                </p>
              </div>
            ) : (
              <ul className="divide-y divide-outline-variant">
                {bookmarks.map((post) => (
                  <li
                    key={post.id}
                    className="px-space-lg py-5 transition-colors hover:bg-surface-container-low/50"
                  >
                    <div className="mb-space-sm flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-button bg-surface-container px-2 py-0.5 text-label-sm text-on-surface-variant"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/post/${post.id}`}
                      onClick={closeDrawer}
                      className="block break-words text-title-md leading-snug text-on-surface transition-colors hover:text-primary focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      {post.title}
                    </Link>
                    <div className="mt-space-md flex items-center justify-between gap-3">
                      <Link
                        href={`/post/${post.id}`}
                        onClick={closeDrawer}
                        className="inline-flex items-center gap-1 text-label-sm text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        Read article <Icon name="arrowRight" className="h-4 w-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => removeBookmark(post.id)}
                        aria-label={`Remove ${post.title} from Reading List`}
                        className="inline-flex min-h-9 items-center gap-1 rounded-button px-2 text-label-sm text-on-surface-variant transition-colors hover:bg-error-container/50 hover:text-error focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                      >
                        <Icon name="bookmark" className="h-4 w-4" /> Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <footer className="flex shrink-0 flex-col gap-3 border-t border-outline-variant bg-surface-container-lowest px-space-lg py-space-md sm:flex-row sm:items-center sm:justify-between">
            <p
              role={persistenceStatus === "memory-only" || persistenceStatus === "recovery-required" ? "status" : undefined}
              className={`text-label-sm ${persistenceStatus === "memory-only" || persistenceStatus === "recovery-required" ? "text-on-error-container" : "text-on-surface-variant"}`}
            >
              {persistenceLabel}
            </p>
            <button
              type="button"
              onClick={clearAllBookmarks}
              disabled={!isHydrated || bookmarks.length === 0}
              className="min-h-10 rounded-button border border-outline-variant bg-surface-container-lowest px-space-md text-label-md text-on-surface transition-colors hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50"
            >
              Clear All
            </button>
          </footer>
        </div>
      </dialog>
    </>
  );
}