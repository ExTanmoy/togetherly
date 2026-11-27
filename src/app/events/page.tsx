import EventsFilter from "@/components/events/EventsFilter";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import getEvents from "@/lib/data";
import { getLocalDateKey, getUpcomingEvents } from "@/lib/upcomingEvents";
import { cn } from "cn";
import { CalendarHeart, Plus } from "lucide-react";
import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";

const EventsDataLoader = async () => {
  const events = await getEvents();

  // "Today" depends on request time, so opt into dynamic rendering.
  await connection();
  const upcomingEvents = getUpcomingEvents(events, getLocalDateKey(new Date()));

  return <EventsFilter events={upcomingEvents} />;
};

const EventsPage = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-12">
      <div className="flex items-center justify-between text-xs uppercase tracking-wider">
        <span className="font-bold text-brand-accent dark:text-brand">
          Upcoming Events
        </span>
        <span className="font-medium text-muted-foreground">
          VOLUNTEER • CONNECT • CONTRIBUTE
        </span>
      </div>

      {/* Hero Section */}
      <div className="mt-6 grid grid-cols-1 items-center gap-8 md:grid-cols-2">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Find Your Next Way to Make a Difference.
          </h1>
          <p className="mt-4 text-base text-muted-foreground">
            Explore meaningful local initiatives and discover opportunities to
            bring positive change to your community.
          </p>
        </div>

        <div className="mt-8 flex flex-col justify-center md:mt-0 md:items-end">
          <div className="w-full max-w-sm">
            <div className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <CalendarHeart className="h-5 w-5 shrink-0 text-brand" />
              <span>Your Next Chapter Starts Here</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Discover events, meet volunteers, and become part of something
              meaningful.
            </p>
            <Link
              href="/events/create"
              className={cn(
                buttonVariants({
                  className:
                    "mt-4 h-11 w-full bg-brand text-brand-foreground hover:bg-brand/90",
                }),
              )}
            >
              <Plus className="mr-1.5 h-4 w-4" />
              Create an Event
            </Link>
          </div>
        </div>
      </div>

      <Separator className="my-8 bg-border" />

      <Suspense
        fallback={<p className="text-muted-foreground">Loading events...</p>}
      >
        <EventsDataLoader />
      </Suspense>
    </div>
  );
};

export default EventsPage;