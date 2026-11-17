import { cn } from "@/lib/utils";

const statistics = [
  {
    value: "1,200+",
    label: "Active Volunteers",
    tone: "text-brand dark:text-green-400",
  },
  {
    value: "150+",
    label: "Events Completed",
    tone: "text-green-700 dark:text-brand-foreground",
  },
  {
    value: "13,000+",
    label: "Lives Impacted",
    tone: "text-indigo-600 dark:text-indigo-400",
  },
  {
    value: "100%",
    label: "Community Driven",
    tone: "text-amber-600 dark:text-amber-400",
  },
];

export function StatisticsSection() {
  return (
    <section
      aria-labelledby="statistics-heading"
      className="w-full bg-brand-soft/40 dark:bg-background"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <h2 id="statistics-heading" className="sr-only">
          Togetherly in numbers
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {statistics.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border/60 bg-card p-6 text-center shadow-sm sm:p-8"
            >
              <p className={cn("text-4xl font-bold tracking-tight sm:text-5xl", stat.tone)}>
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-medium text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
