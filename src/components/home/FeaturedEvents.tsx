import { IEventCard } from "@/types";
import { HeartHandshake } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import EventCard from "../events/EventCard";
import { connection } from "next/server";

// using mongodb limit operator
async function getUpcomingEventsFromDB(): Promise<IEventCard[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/events/upcoming`, {
      cache: "no-store",
    });

    if (!res.ok) {
      return [];
    }

    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Failed to load upcoming events:", error);
    return [];
  }
}

// async component for data fetching
const FeaturedEventsGrid = async () => {
  await connection();
  const featuredEvents = await getUpcomingEventsFromDB();

  if (featuredEvents.length === 0) {
    return (
      <div className="mt-8 rounded-2xl border border-dashed border-border p-12 text-center">
        <p className="text-muted-foreground">No upcoming events found.</p>
      </div>
    );
  }

  return (
    <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {featuredEvents.map((event, index) => (
        <EventCard
          key={event._id ?? `${event.title}-${index}`}
          event={event}
          variant="default"
        />
      ))}
    </div>
  );
};

// skeleton fallback
const FeaturedEventsSkeleton = () => {
  return (
    <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, idx) => (
        <div
          key={idx}
          className="h-80 animate-pulse rounded-2xl border border-border bg-muted/40"
        />
      ))}
    </div>
  );
};

// main component
const FeaturedEvents = () => {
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

      {/* Wrapping data fetching component by suspense */}
      <Suspense fallback={<FeaturedEventsSkeleton />}>
        <FeaturedEventsGrid />
      </Suspense>
    </section>
  );
};

export default FeaturedEvents;