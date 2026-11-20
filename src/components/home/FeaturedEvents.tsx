import getEvents from "@/lib/data";
import { HeartHandshake } from "lucide-react";
import Link from "next/link";
import EventCard from "../events/EventCard";

const FeaturedEvents = async () => {
  const events = await getEvents();
  const featuredEvents = events?.slice(5, 11) ?? [];

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Section Header */}
      <div>
        {/* Eyebrow with Icon */}
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brand-accent dark:text-brand">
          <HeartHandshake className="size-5 shrink-0 text-brand" />
          <span>Making a Difference Together</span>
        </div>

        {/* Main Heading */}
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Small Acts. Big Impact.
        </h2>

        {/* Subheading & Browse All Link */}
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-base text-muted-foreground">
            Find your next opportunity to help, connect, and make a lasting
            difference.
          </p>

          <Link
            href="/events"
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-accent transition-colors hover:text-brand dark:text-brand dark:hover:text-brand/80"
          >
            <span>Browse all</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>

      {/* Events Grid (Max 6 Cards) */}
      {featuredEvents.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-border p-12 text-center">
          <p className="text-muted-foreground">No upcoming events found.</p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredEvents.map((event, index) => (
            <EventCard
              key={event._id ?? `${event.title}-${index}`}
              event={event}
            />
          ))}
        </div>
      )}
    </section>
  );
};

export default FeaturedEvents;