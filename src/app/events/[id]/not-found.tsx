import Link from "next/link";
import { CalendarX2, ChevronLeft } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function EventNotFound() {
  return (
    <main className="relative min-h-screen bg-background">
      <div className="mx-auto flex min-h-[65vh] max-w-7xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8">
        <div className="flex size-20 items-center justify-center rounded-full bg-brand-soft text-brand shadow-sm dark:bg-brand/15 dark:text-brand-accent">
          <CalendarX2 className="size-9" />
        </div>

        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Event not found
        </h1>

        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          The event you are looking for may have been removed or the link may be
          incorrect.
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
    </main>
  );
}
