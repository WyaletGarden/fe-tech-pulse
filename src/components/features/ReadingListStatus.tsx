"use client";

import { useReadingList } from "@/context/ReadingListContext";

export default function ReadingListStatus() {
  const { persistenceStatus, resetCorruptedStorage } = useReadingList();

  if (persistenceStatus === "loading" || persistenceStatus === "available") {
    return null;
  }

  const isRecoveryRequired = persistenceStatus === "recovery-required";
  const message =
    persistenceStatus === "memory-only"
      ? "Bookmarks are available for this session only and may be lost after reload because browser storage is unavailable."
      : persistenceStatus === "saved-with-warning"
        ? "Bookmarks were saved, but legacy storage cleanup did not finish. The current saved list remains in use."
        : "Saved bookmark data could not be read safely. Existing browser data has been left untouched. You can keep browsing in memory or reset the unreadable saved data."

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-3">
      <div
        role={isRecoveryRequired ? "alert" : "status"}
        aria-live={isRecoveryRequired ? "assertive" : "polite"}
        className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950"
      >
        <p>{message}</p>
        {isRecoveryRequired && (
          <button
            type="button"
            onClick={resetCorruptedStorage}
            className="shrink-0 rounded-md border border-amber-500 bg-white px-3 py-2 font-semibold text-amber-950 hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-800"
          >
            Reset saved data
          </button>
        )}
      </div>
    </div>
  );
}
