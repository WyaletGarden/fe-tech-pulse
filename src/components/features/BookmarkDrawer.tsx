"use client";

import { useRef } from "react";
import Link from "next/link";
import { useReadingList } from "@/context/ReadingListContext";

export default function BookmarkDrawer() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const {
    bookmarks,
    removeBookmark,
    clearAllBookmarks,
    isHydrated,
  } = useReadingList();

  const openDrawer = () => {
    dialogRef.current?.showModal();
  };

  const closeDrawer = () => {
    dialogRef.current?.close();
  };

  return (
    <>
      <button
        type="button"
        onClick={openDrawer}
        disabled={!isHydrated}
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium hover:bg-gray-100 disabled:opacity-50"
        aria-haspopup="dialog"
      >
        Bookmarks ({isHydrated ? bookmarks.length : 0})
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="reading-list-title"
        className="fixed inset-y-0 right-0 left-auto m-0 h-full max-h-none w-full max-w-md overflow-y-auto border-0 bg-white p-0 text-gray-900 shadow-xl backdrop:bg-black/50"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeDrawer();
          }
        }}
      >
        <div className="min-h-full p-5">
          <div className="flex items-center justify-between border-b border-gray-200 pb-4">
            <h2
              id="reading-list-title"
              className="text-xl font-bold"
            >
              Reading List ({bookmarks.length})
            </h2>

            <button
              type="button"
              onClick={closeDrawer}
              className="rounded-lg px-3 py-2 hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              aria-label="Close reading list"
            >
              <span aria-hidden="true">✕</span>
            </button>
          </div>

          {bookmarks.length > 0 && (
            <div className="flex justify-end border-b border-gray-100 py-3">
              <button
                type="button"
                onClick={clearAllBookmarks}
                disabled={!isHydrated || bookmarks.length === 0}
                className="rounded-lg px-3 py-2 text-sm font-medium text-red-700 transition-colors hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Clear all bookmarks
              </button>
            </div>
          )}

          {bookmarks.length === 0 ? (
            <div className="py-12 text-center text-gray-500">
              <p>No saved articles yet.</p>

              <p className="mt-2 text-sm">
                Bookmark articles to read them later.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-gray-200">
              {bookmarks.map((post) => (
                <li
                  key={post.id}
                  className="flex items-start justify-between gap-4 py-4"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/post/${post.id}`}
                      onClick={closeDrawer}
                      className="break-words font-medium hover:text-blue-600"
                    >
                      {post.title}
                    </Link>

                    <p className="mt-1 text-sm text-gray-500">
                      {post.tags.join(", ")}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeBookmark(post.id)}
                    className="shrink-0 rounded px-2 py-1 text-sm text-red-600 hover:bg-red-50"
                    aria-label={`Remove ${post.title}`}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </dialog>
    </>
  );
}
