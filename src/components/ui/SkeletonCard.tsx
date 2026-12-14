export default function SkeletonCard() {
  return (
    <article
      aria-hidden="true"
      className="flex h-full min-h-64 flex-col gap-space-md rounded-card border border-outline-variant bg-surface-container-lowest p-space-lg motion-safe:animate-pulse"
    >
      <div className="flex items-start justify-between gap-space-sm">
        <div className="flex gap-space-xs">
          <span className="h-6 w-16 rounded-button bg-surface-container-high" />
          <span className="h-6 w-20 rounded-button bg-surface-container-low" />
        </div>
        <span className="h-9 w-9 rounded-button bg-surface-container-low" />
      </div>
      <div className="space-y-2 pt-1">
        <span className="block h-6 w-4/5 rounded bg-surface-container-high" />
        <span className="block h-6 w-2/3 rounded bg-surface-container-high" />
      </div>
      <div className="space-y-2">
        <span className="block h-4 w-full rounded bg-surface-container-low" />
        <span className="block h-4 w-11/12 rounded bg-surface-container-low" />
      </div>
      <div className="mt-auto flex items-center justify-between border-t border-outline-variant pt-space-md">
        <span className="h-4 w-24 rounded bg-surface-container-low" />
        <span className="h-4 w-20 rounded bg-surface-container-low" />
      </div>
    </article>
  );
}