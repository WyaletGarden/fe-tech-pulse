type TagBarProps = {
  tags: string[];
};

export default function TagBar({ tags }: TagBarProps) {
  return (
    <section aria-labelledby="topics-heading">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-700">
            Browse the landscape
          </p>
          <h2
            id="topics-heading"
            className="mt-1 text-2xl font-semibold tracking-tight text-slate-950"
          >
            Explore topics
          </h2>
        </div>
        <p className="text-sm text-slate-500">
          {tags.length} {tags.length === 1 ? "topic" : "topics"}
        </p>
      </div>

      <div className="-mx-4 mt-5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
        <ul
          aria-label="Technology topics"
          className="flex w-max min-w-full gap-2 whitespace-nowrap"
        >
          {tags.map((tag) => (
            <li key={tag} className="shrink-0 whitespace-nowrap">
              <span className="inline-flex items-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
                {tag}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
