export default function EventDetailsLoading() {
  return (
    <main className="relative min-h-screen bg-background">
      <div
        className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8"
        role="status"
        aria-label="Loading event"
      >
        <span className="sr-only">Loading event...</span>

        <div className="h-8 w-56 animate-pulse rounded-full bg-muted" />
        <div className="mt-6 aspect-16/10 w-full animate-pulse rounded-2xl bg-muted sm:aspect-21/9 sm:rounded-3xl" />

        <div className="mt-6 flex gap-2">
          <div className="h-7 w-28 animate-pulse rounded-full bg-muted" />
          <div className="h-7 w-24 animate-pulse rounded-full bg-muted" />
        </div>

        <div className="mt-4 h-10 w-3/4 animate-pulse rounded-xl bg-muted" />
        <div className="mt-6 h-20 w-full animate-pulse rounded-2xl bg-muted" />

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="h-52 animate-pulse rounded-2xl bg-muted" />
            <div className="h-72 animate-pulse rounded-2xl bg-muted" />
          </div>
          <div className="space-y-5">
            <div className="h-44 animate-pulse rounded-2xl bg-muted" />
            <div className="h-56 animate-pulse rounded-2xl bg-muted" />
          </div>
        </div>
      </div>
    </main>
  );
}
