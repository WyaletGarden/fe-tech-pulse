"use client";

import { useRef } from "react";
import { useReadingList } from "@/context/ReadingListContext";
import Icon from "@/components/ui/Icon";

export default function ReadingListStatus() {
  const { persistenceStatus, resetCorruptedStorage } = useReadingList();
  const recoveryDialogRef = useRef<HTMLDialogElement>(null);

  if (persistenceStatus === "loading" || persistenceStatus === "available") {
    return null;
  }

  const isRecoveryRequired = persistenceStatus === "recovery-required";
  const message =
    persistenceStatus === "memory-only"
      ? "Bookmarks are available for this session only and may be lost after reload because browser storage is unavailable."
      : persistenceStatus === "saved-with-warning"
        ? "Bookmarks were saved, but legacy storage cleanup did not finish. The current saved list remains in use."
        : "Saved bookmark data could not be read safely. Existing browser data has been left untouched.";

  const openRecoveryDialog = () => recoveryDialogRef.current?.showModal();
  const closeRecoveryDialog = () => recoveryDialogRef.current?.close();

  return (
    <>
      <div className="mx-auto w-full max-w-7xl px-6 pt-space-sm">
        <div
          role={isRecoveryRequired ? "alert" : "status"}
          aria-live={isRecoveryRequired ? "assertive" : "polite"}
          className="flex flex-wrap items-center justify-between gap-space-md rounded-card border border-tertiary-fixed bg-tertiary-fixed/50 px-space-md py-space-sm text-body-sm text-on-tertiary-fixed-variant"
        >
          <div className="flex min-w-0 items-start gap-space-sm">
            <Icon name="warning" className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              {isRecoveryRequired && (
                <p className="font-semibold">Reading List data recovery required</p>
              )}
              <p>{message}</p>
            </div>
          </div>
          {isRecoveryRequired && (
            <button
              type="button"
              onClick={openRecoveryDialog}
              className="min-h-10 shrink-0 rounded-button border border-outline-variant bg-surface-container-lowest px-space-md text-label-md text-on-surface transition-colors hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Review recovery
            </button>
          )}
        </div>
      </div>

      {isRecoveryRequired && (
        <dialog
          ref={recoveryDialogRef}
          aria-labelledby="reading-list-recovery-title"
          className="fixed inset-0 m-auto w-[min(calc(100vw-2rem),32rem)] max-w-none rounded-card border border-outline-variant bg-surface-container-lowest p-0 text-on-surface backdrop:bg-on-background/30"
        >
          <section className="p-space-lg sm:p-space-xl">
            <div className="flex items-start justify-between gap-space-md">
              <div className="flex items-start gap-space-md">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-button border border-outline-variant bg-tertiary-fixed/50 text-on-tertiary-fixed-variant">
                  <Icon name="warning" className="h-5 w-5" />
                </span>
                <div>
                  <h2 id="reading-list-recovery-title" className="text-headline-sm text-on-surface">
                    Reading List data recovery required
                  </h2>
                  <p className="mt-space-sm text-body-sm text-on-surface-variant">
                    Resetting replaces unreadable saved data with an empty list. Cancel to leave all stored data untouched.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeRecoveryDialog}
                aria-label="Close recovery dialog"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-button text-on-surface-variant transition-colors hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <Icon name="close" className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-space-xl flex flex-col-reverse gap-space-sm border-t border-outline-variant pt-space-md sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={closeRecoveryDialog}
                className="min-h-10 rounded-button border border-outline-variant bg-surface-container-lowest px-space-md text-label-md text-on-surface transition-colors hover:bg-surface-container-low focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  resetCorruptedStorage();
                  closeRecoveryDialog();
                }}
                className="inline-flex min-h-10 items-center justify-center gap-space-sm rounded-button bg-error px-space-md text-label-md font-semibold text-on-primary transition-colors hover:bg-on-error-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-error"
              >
                Reset saved data
              </button>
            </div>
          </section>
        </dialog>
      )}
    </>
  );
}