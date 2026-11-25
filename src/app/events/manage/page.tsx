import ManageEventsList from "@/components/events/ManageEventsList";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { getServerSession } from "@/lib/auth.server";
import getEvents from "@/lib/data";
import { cn } from "@/lib/utils";
import { FolderKanban, Plus } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

const MyEventsLoader = async () => {
  const session = await getServerSession();
  const userEmail = session?.user?.email;

  const allEvents = await getEvents();
  const myEvents = userEmail
    ? allEvents.filter((event) => event.organizerEmail === userEmail)
    : [];

  return <ManageEventsList initialEvents={myEvents} />;
};

const ManageEventPage = () => {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-12">
      {/* Top Eyebrow Bar */}
      <div className="flex items-center justify-between text-xs uppercase tracking-wider">
        <span className="font-bold text-brand-accent dark:text-brand">
          Manage Events
        </span>
        <span className="font-medium text-muted-foreground">
          ORGANIZE • UPDATE • LEAD
        </span>
      </div>

      {/* Hero Section */}
      <div className="mt-6 grid grid-cols-1 items-center gap-8 md:grid-cols-2">
        {/* Left Column */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Manage Your Created Initiatives.
          </h1>
          <p className="mt-4 text-base text-muted-foreground">
            Review, update details, or remove the volunteer events you have
            organized for your community.
          </p>
        </div>

        {/* Right Column */}
        <div className="mt-8 flex flex-col justify-center md:mt-0 md:items-end">
          <div className="w-full max-w-sm">
            <div className="flex items-center gap-2 text-lg font-semibold text-foreground">
              <FolderKanban className="h-5 w-5 shrink-0 text-brand" />
              <span>Ready to Host Another Event?</span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">
              Launch a new community initiative and invite volunteers to join
              your cause.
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

      {/* Divider */}
      <Separator className="my-8 bg-border" />

      {/* Manageable Events List */}
      <Suspense
        fallback={
          <p className="text-muted-foreground">Loading your events...</p>
        }
      >
        <MyEventsLoader />
      </Suspense>
    </div>
  );
};

export default ManageEventPage;
