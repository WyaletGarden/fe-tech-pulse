export default function SkeletonCard() {
  return (
    <article
      aria-hidden="true"
      className="flex h-full min-h-64 flex-col gap-4 rounded-xl border border-gray-200 bg-white p-5 motion-safe:animate-pulse"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex gap-2">
          <span className="h-6 w-16 rounded-full bg-gray-200" />
          <span className="h-6 w-20 rounded-full bg-gray-100" />
        </div>
        <span className="h-9 w-9 rounded-md bg-gray-100" />
      </div>
      <div className="space-y-2 pt-1">
        <span className="block h-6 w-4/5 rounded bg-gray-200" />
        <span className="block h-6 w-2/3 rounded bg-gray-200" />
      </div>
      <div className="space-y-2">
        <span className="block h-4 w-full rounded bg-gray-100" />
        <span className="block h-4 w-11/12 rounded bg-gray-100" />
      </div>
      <div className="mt-auto flex items-center justify-between border-t border-gray-100 pt-4">
        <span className="h-4 w-24 rounded bg-gray-100" />
        <span className="h-4 w-20 rounded bg-gray-100" />
      </div>
    </article>
  );
}
