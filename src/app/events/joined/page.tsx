import EventCard from "@/components/events/EventCard";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import getEvents from "@/lib/data";
import { IEventCard } from "@/types";
import { cn } from "cn";
import { CheckCircle2, Compass } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

interface IJoinedEventItem {
  event: IEventCard;
  joinedAt?: string;
}


async function getJoinedEvents(): Promise<IJoinedEventItem[]> {

  const allEvents = await getEvents();


  return (allEvents ?? []).map((event) => ({
    event,
    joinedAt: "Fri, Nov 20, 2026",
  }));
}

const JoinedEventsList = async () => {
  const joinedItems = await getJoinedEvents();

  if (!joinedItems || joinedItems.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-border p-12 text-center">
        <p className="text-muted-foreground">
          You haven&apos;t joined any events yet.
        </p>
        <Link
          href="/events"
          className={cn(
            buttonVariants({
              className:
                "mt-4 bg-brand text-brand-foreground hover:bg-brand/90",
            }),
          )}
        >
          <Compass className="mr-1.5 h-4 w-4" />
          Explore Events
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {joinedItems.map(({ event, joinedAt }, index) => (
        <EventCard
          key={event._id ?? `${event.title}-${index}`}
          event={event}
          variant="joined"
          joinedDate={joinedAt}
        />
      ))}
    </div>
  );
};

const JoinedEventsPage = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-12">
      {/* Top Eyebrow Bar */}
      <div className="flex items-center justify-between text-xs uppercase tracking-wider">
        <span className="font-bold text-brand-accent dark:text-brand">
          Joined Events
        </span>
        <span className="font-medium text-muted-foreground">
          COMMITTED • ACTIVE • IMPACTFUL
        </span>
      </div>

      {/* Hero Section */}
      <div className="mt-6 grid grid-cols-1 items-center gap-8 md:grid-cols-2">
        {/* Left Column */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Your Joined Initiatives.
          </h1>
          <p className="mt-4 text-base text-muted-foreground">
            Keep track of all the community events you&apos;ve signed up for and
            stay ready for your upcoming volunteer days.
          </p>
        </div>

        {/* Right Column */}
        <div className="mt-8 flex flex-col justify-center md:mt-0 md:items-end">
          <div className="w-full max-w-sm">
            <div className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-brand" />
              <span>Ready to Make More Impact?</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Browse more local initiatives and join another cause that matters
              to you.
            </p>
            <Link
              href="/events"
              className={cn(
                buttonVariants({
                  className:
                    "mt-4 h-11 w-full bg-brand text-brand-foreground hover:bg-brand/90",
                }),
              )}
            >
              <Compass className="mr-1.5 h-4 w-4" />
              Browse All Events
            </Link>
          </div>
        </div>
      </div>

      {/* Divider */}
      <Separator className="my-8 bg-border" />

      {/* Joined Events Grid */}
      <Suspense
        fallback={
          <p className="text-muted-foreground">Loading joined events...</p>
        }
      >
        <JoinedEventsList />
      </Suspense>
    </div>
  );
};

export default JoinedEventsPage;