export default function EventsLoading() {
  return (
    <div
      className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-12"
      role="status"
      aria-label="Loading events"
    >
      <span className="sr-only">Loading events...</span>

      <div className="flex items-center justify-between gap-4 text-xs uppercase tracking-wider">
        <div className="h-3 w-28 animate-pulse rounded-full bg-muted" />
        <div className="h-3 w-40 animate-pulse rounded-full bg-muted sm:w-56" />
      </div>

      <div className="mt-6 grid grid-cols-1 items-center gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <div className="h-9 w-full animate-pulse rounded-xl bg-muted sm:h-11 lg:h-14" />
          <div className="h-9 w-2/3 animate-pulse rounded-xl bg-muted sm:h-11 lg:h-14" />
          <div className="h-4 w-full animate-pulse rounded-full bg-muted" />
          <div className="h-4 w-4/5 animate-pulse rounded-full bg-muted" />
        </div>

        <div className="mt-8 flex flex-col justify-center md:mt-0 md:items-end">
          <div className="w-full max-w-sm space-y-3">
            <div className="h-6 w-3/4 animate-pulse rounded-full bg-muted" />
            <div className="h-4 w-full animate-pulse rounded-full bg-muted" />
            <div className="h-4 w-2/3 animate-pulse rounded-full bg-muted" />
            <div className="h-11 w-full animate-pulse rounded-lg bg-muted" />
          </div>
        </div>
      </div>

      <div className="my-8 h-px w-full bg-border" />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="h-5 w-40 animate-pulse rounded-full bg-muted" />
        <div className="h-9 w-full animate-pulse rounded-full bg-muted sm:w-64" />
      </div>

      <div className="m-4 flex flex-wrap gap-2">
        {Array.from({ length: 9 }).map((_, index) => (
          <div
            key={index}
            className="h-7 w-20 animate-pulse rounded-full bg-muted"
          />
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-80 animate-pulse rounded-2xl border border-border bg-muted/40"
          />
        ))}
      </div>
    </div>
  );
}
