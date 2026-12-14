type TagBarProps = {
  tags: string[];
};

export default function TagBar({ tags }: TagBarProps) {
  return (
    <section aria-labelledby="topics-heading" className="py-space-lg">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-label-sm font-semibold uppercase text-primary">
            Browse the landscape
          </p>
          <h2
            id="topics-heading"
            className="mt-1 text-headline-md text-on-surface"
          >
            Explore topics
          </h2>
        </div>
        <p className="text-label-sm text-on-surface-variant">
          {tags.length} {tags.length === 1 ? "topic" : "topics"}
        </p>
      </div>

      <div className="-mx-6 mt-space-md overflow-x-auto px-6 pb-1 sm:mx-0 sm:px-0">
        <ul
          aria-label="Technology topics"
          className="flex w-max min-w-full gap-space-sm whitespace-nowrap"
        >
          {tags.map((tag) => (
            <li key={tag} className="shrink-0 whitespace-nowrap">
              <span className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container px-space-md py-space-xs text-label-sm text-on-surface-variant">
                {tag}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
