export default function HomeLoading() {
  return (
    <main className="flex-1" role="status" aria-label="Loading page">
      <span className="sr-only">Loading page...</span>

      <section className="relative w-full overflow-hidden bg-linear-to-br from-brand-soft via-background to-brand-soft-2 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-900">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
          <div className="max-w-2xl space-y-5">
            <div className="h-14 w-64 animate-pulse rounded-xl bg-muted/70 sm:h-16 sm:w-80 lg:h-20 lg:w-96" />
            <div className="h-8 w-full max-w-lg animate-pulse rounded-lg bg-muted/70 sm:h-9" />
            <div className="h-4 w-full max-w-xl animate-pulse rounded-full bg-muted/70" />
            <div className="h-4 w-3/4 max-w-md animate-pulse rounded-full bg-muted/70" />
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <div className="h-12 w-full animate-pulse rounded-full bg-muted/70 sm:w-44" />
              <div className="h-12 w-full animate-pulse rounded-full bg-muted/70 sm:w-40" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="h-4 w-48 animate-pulse rounded-full bg-muted" />
        <div className="mt-3 h-9 w-72 max-w-full animate-pulse rounded-lg bg-muted" />
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-80 animate-pulse rounded-2xl border border-border bg-muted/40"
            />
          ))}
        </div>
      </section>
    </main>
  );
}
