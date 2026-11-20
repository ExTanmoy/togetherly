import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  AlignLeft,
  CalendarDays,
  CalendarX2,
  CheckCircle2,
  ChevronLeft,
  Clock,
  HandHeart,
  Mail,
  MapPin,
  ServerCrash,
  ShieldCheck,
  Tag,
  UserRound,
} from "lucide-react";

import EventJoinButton from "@/components/events/EventJoinButton";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import type { IEventCard } from "@/types";

const EVENTS_API_URL = "http://localhost:5000";

const VOLUNTEER_GUIDELINES = [
  "Please check in at least 15 minutes ahead of the event to ensure everything is ready before activities begin.",
  "Choose comfortable and practical clothing that allows you to move freely while performing volunteer duties.",
  "Make sure to bring any assigned supplies, donated goods, or pre-arranged materials needed for the event.",
  "Follow the instructions of the event coordinators and cooperate with fellow volunteers throughout the activity.",
  "Treat every participant with kindness, respect, and understanding, regardless of their background or circumstances.",
] as const;

interface IEventDetails extends IEventCard {
  time?: string;
  status?: string;
  organizerName?: string;
}

type EventFetchResult =
  | { status: "success"; event: IEventDetails }
  | { status: "not-found" }
  | { status: "error" };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function parseEventDate(value?: string) {
  if (!value) return null;

  const normalized = /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? `${value}T00:00:00`
    : value;
  const parsed = new Date(normalized);

  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function formatEventDate(value?: string) {
  const date = parseEventDate(value);

  if (!date) return value?.trim() || "Date to be announced";

  return new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function formatEventTime(event: IEventDetails) {
  if (event.time?.trim()) return event.time.trim();
  if (!event.date?.includes("T")) return null;

  const date = parseEventDate(event.date);
  if (!date) return null;

  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
  }).format(date);
}

function getEventStatus(event: IEventDetails) {
  const providedStatus = event.status?.trim();

  if (providedStatus) {
    return (
      providedStatus.charAt(0).toUpperCase() + providedStatus.slice(1)
    );
  }

  const eventDate = parseEventDate(event.date);
  if (!eventDate) return "Upcoming";

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const eventDay = new Date(eventDate);
  eventDay.setHours(0, 0, 0, 0);

  return eventDay.getTime() < today.getTime() ? "Completed" : "Upcoming";
}

async function fetchEvent(id: string): Promise<EventFetchResult> {
  try {
    const res = await fetch(
      `${EVENTS_API_URL}/event/${encodeURIComponent(id)}`,
      { cache: "no-store" },
    );

    if (res.status === 404) return { status: "not-found" };
    if (!res.ok) return { status: "error" };

    const payload: unknown = await res.json();
    const raw =
      isRecord(payload) && "event" in payload ? payload.event : payload;

    if (!isRecord(raw) || typeof raw.title !== "string") {
      return { status: "not-found" };
    }

    return { status: "success", event: raw as unknown as IEventDetails };
  } catch {
    return { status: "error" };
  }
}

function DetailItem({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) {
  return (
    <div className="flex flex-1 items-center gap-3 px-4 py-4 sm:px-5">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand dark:bg-brand/15 dark:text-brand-accent">
        <Icon className="size-5" />
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          {label}
        </p>
        <p className="mt-0.5 text-sm font-semibold leading-snug text-foreground">
          {value}
        </p>
      </div>
    </div>
  );
}

function SectionHeading({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand dark:bg-brand/15 dark:text-brand-accent">
        <Icon className="size-5" />
      </span>
      <div>
        <h2 className="text-xl font-bold tracking-tight text-foreground">
          {title}
        </h2>
        <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
      </div>
    </div>
  );
}

function EventUnavailable({ status }: { status: "not-found" | "error" }) {
  const isNotFound = status === "not-found";
  const Icon = isNotFound ? CalendarX2 : ServerCrash;

  return (
    <div className="mx-auto flex min-h-[65vh] max-w-7xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8">
      <div className="flex size-20 items-center justify-center rounded-full bg-brand-soft text-brand shadow-sm dark:bg-brand/15 dark:text-brand-accent">
        <Icon className="size-9" />
      </div>

      <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        {isNotFound ? "Event not found" : "Unable to load this event"}
      </h1>

      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
        {isNotFound
          ? "The event you are looking for may have been removed or the link may be incorrect."
          : "We could not reach the events service. Please check your connection and try again in a moment."}
      </p>

      <Link
        href="/events"
        className={cn(
          buttonVariants({ size: "lg" }),
          "mt-8 h-11 rounded-full bg-brand px-6 text-brand-foreground shadow-sm hover:bg-brand/90",
        )}
      >
        <ChevronLeft className="size-4" />
        Back to upcoming events
      </Link>
    </div>
  );
}

function EventDetailsSkeleton() {
  return (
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
  );
}

async function EventContent({
  params,
}: Pick<PageProps<"/events/[id]">, "params">) {
  const { id } = await params;
  const result = await fetchEvent(id);

  if (result.status !== "success") {
    return <EventUnavailable status={result.status} />;
  }

  const { event } = result;
  const status = getEventStatus(event);
  const isUpcoming = status.toLowerCase() === "upcoming";
  const time = formatEventTime(event);

  const organizerName = event.organizerName?.trim() || "Togetherly Admin";
  const organizerEmail =
    event.organizerEmail?.trim() || "organizer@togetherly.com";
  const organizerInitials =
    organizerName
      .split(" ")
      .filter(Boolean)
      .map((part) => part.charAt(0))
      .slice(0, 2)
      .join("")
      .toUpperCase() || "TA";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* 1. Top Navigation */}
      <Link
        href="/events"
        className="group -ml-2 inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-brand-soft hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:hover:bg-brand/10 dark:hover:text-brand-accent"
      >
        <ChevronLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
        Back to upcoming events
      </Link>

      {/* 2. Hero Section */}
      <article>
        <div className="relative mt-6 aspect-16/10 w-full overflow-hidden rounded-2xl border border-border/70 bg-brand-soft/60 shadow-sm sm:aspect-21/9 sm:rounded-3xl">
          {event.imageUrl ? (
            <>
              <Image
                src={event.imageUrl}
                alt={event.title || "Event cover image"}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-black/45 via-black/5 to-transparent dark:from-black/65"
              />
            </>
          ) : (
            <div className="flex size-full items-center justify-center">
              <HandHeart
                className="size-16 text-brand/35"
                strokeWidth={1.25}
              />
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-col gap-4 sm:mt-8">
          <div className="flex flex-wrap items-center gap-2">
            {event.category && (
              <Badge
                variant="outline"
                className="h-7 gap-1.5 rounded-full border-brand/25 bg-brand-soft px-3 text-xs font-bold text-brand dark:border-brand/30 dark:bg-brand/15 dark:text-brand-accent"
              >
                <Tag className="size-3.5" />
                {event.category}
              </Badge>
            )}

            <Badge
              variant="outline"
              className={cn(
                "h-7 gap-1.5 rounded-full px-3 text-xs font-bold",
                isUpcoming
                  ? "border-brand/25 bg-brand/10 text-brand dark:border-brand/30 dark:bg-brand/15 dark:text-brand-accent"
                  : "border-border bg-muted text-muted-foreground",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "size-1.5 rounded-full",
                  isUpcoming ? "bg-brand-accent" : "bg-muted-foreground",
                )}
              />
              {status}
            </Badge>
          </div>

          <h1 className="max-w-4xl text-balance text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {event.title || "Untitled Event"}
          </h1>
        </div>

        <div className="mt-7 flex flex-col divide-y divide-border/70 overflow-hidden rounded-2xl border border-border/70 bg-card/60 shadow-xs sm:flex-row sm:divide-x sm:divide-y-0">
          <DetailItem
            icon={CalendarDays}
            label="Date"
            value={formatEventDate(event.date)}
          />
          <DetailItem
            icon={MapPin}
            label="Location"
            value={event.location?.trim() || "Location to be announced"}
          />
          {time && <DetailItem icon={Clock} label="Time" value={time} />}
        </div>

        {/* 3. Main Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-10">
          {/* Left Column: Details & Guidelines */}
          <div className="space-y-6 lg:col-span-2">
            <Card className="border-border/70 shadow-sm">
              <CardHeader className="border-b border-border/60">
                <SectionHeading
                  icon={AlignLeft}
                  title="About this Event"
                  description="The story behind this community initiative"
                />
              </CardHeader>
              <CardContent>
                <p className="whitespace-pre-line text-[15px] leading-7 text-muted-foreground">
                  {event.description?.trim() ||
                    "No description has been provided for this event yet."}
                </p>
              </CardContent>
            </Card>

            <Card className="border-border/70 shadow-sm">
              <CardHeader className="border-b border-border/60">
                <SectionHeading
                  icon={ShieldCheck}
                  title="Volunteer Guidelines"
                  description="A few simple things to help everyone have a great experience"
                />
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {VOLUNTEER_GUIDELINES.map((guideline) => (
                    <li key={guideline} className="flex items-start gap-3">
                      <CheckCircle2
                        className="mt-1 size-5 shrink-0 text-brand"
                        aria-hidden="true"
                      />
                      <p className="text-[15px] leading-7 text-muted-foreground">
                        {guideline}
                      </p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Sidebar */}
          <aside className="lg:col-span-1">
            <div className="space-y-5 lg:sticky lg:top-24">
              {/* Organizer Card */}
              <Card className="border-border/70 shadow-sm">
                <CardHeader className="pb-0">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-muted-foreground">
                      <UserRound className="size-4 text-brand" />
                      Organizer
                    </h2>
                    <Badge
                      variant="outline"
                      className="h-6 rounded-full border-brand/25 bg-brand-soft px-2.5 text-[11px] font-bold text-brand dark:border-brand/30 dark:bg-brand/15 dark:text-brand-accent"
                    >
                      Organizer
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="pt-4">
                  <div className="flex items-center gap-3">
                    <Avatar
                      size="lg"
                      className="size-12 border border-brand/20"
                    >
                      <AvatarImage
                        src="/images/icon-profile.svg"
                        alt={organizerName}
                      />
                      <AvatarFallback className="bg-brand-soft text-sm font-bold text-brand dark:bg-brand/15 dark:text-brand-accent">
                        {organizerInitials}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0">
                      <p className="truncate font-bold text-foreground">
                        {organizerName}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                        <ShieldCheck className="size-3.5 shrink-0 text-brand" />
                        Verified community host
                      </p>
                    </div>
                  </div>

                  <Separator className="my-4 bg-border/70" />

                  <a
                    href={`mailto:${organizerEmail}`}
                    className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-border/60 bg-muted/30 px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:border-brand/25 hover:bg-brand-soft/50 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:hover:bg-brand/10 dark:hover:text-brand-accent"
                  >
                    <Mail className="size-4 shrink-0 text-brand" />
                    <span className="truncate">{organizerEmail}</span>
                  </a>
                </CardContent>
              </Card>

              {/* Action Card */}
              <Card className="overflow-hidden border-brand/20 bg-linear-to-br from-brand-soft/80 via-card to-card shadow-sm dark:border-brand/25 dark:from-brand/10 dark:via-card dark:to-card">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand text-brand-foreground shadow-sm shadow-brand/20">
                      <HandHeart className="size-5" />
                    </span>
                    <div>
                      <h2 className="text-lg font-bold leading-tight text-foreground">
                        Join this initiative
                      </h2>
                      <p className="text-xs text-muted-foreground">
                        Volunteers are welcome
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    Spend a few meaningful hours with your community and help
                    make this event a success.
                  </p>

                  <Separator className="my-5 bg-border/70" />

                  <EventJoinButton />
                </CardContent>
              </Card>
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
}

const EventDetailsPage = ({ params }: PageProps<"/events/[id]">) => {
  return (
    <main className="relative min-h-screen bg-background">
      <Suspense fallback={<EventDetailsSkeleton />}>
        <EventContent params={params} />
      </Suspense>
    </main>
  );
};

export default EventDetailsPage;
