import EventCard from "@/components/events/EventCard";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { auth } from "@/lib/auth";
import { TEventCategory } from "@/types";
import { cn } from "@/lib/utils";
import { CheckCircle2, Compass } from "lucide-react";
import { headers } from "next/headers";
import Link from "next/link";
import { Suspense } from "react";
import { getTokenFromServer } from "@/lib/getTokenFromServer";

interface IJoinedEvent {
  _id?: string;
  userName: string;
  email: string;
  userJoinDate: string;
  eventId: string;
  title: string;
  category: TEventCategory;
  date: string;
  location: string;
  imageUrl: string;
  organizerEmail: string;
}

// Format joined date
const formatJoinedDate = (dateString?: string): string => {
  if (!dateString) return "";

  const parsedDate = new Date(dateString);
  if (Number.isNaN(parsedDate.getTime())) {
    return dateString;
  }

  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsedDate);
};

async function getJoinedEvents(): Promise<IJoinedEvent[]> {
  const session = await auth.api.getSession({
    headers: await headers(), // you need to pass the headers object.
  });
  const user = session?.user;

  if (!user?.email) {
    return [];
  }

  const token = await getTokenFromServer();
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/joined/${encodeURIComponent(user?.email)}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });
  if (!res.ok) {
    return [];
  }
  const joinedEvents = await res.json();

  return (joinedEvents ?? []) as IJoinedEvent[];
}

const JoinedEventsList = async () => {
  const joinedEvents = await getJoinedEvents();

  if (!joinedEvents || joinedEvents.length === 0) {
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
      {joinedEvents.map((joinedEvent, index) => (
        <EventCard
          key={joinedEvent._id ?? `${joinedEvent.title}-${index}`}
          event={joinedEvent}
          variant="joined"
          joinedDate={formatJoinedDate(joinedEvent.userJoinDate)}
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
