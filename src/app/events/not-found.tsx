import Link from "next/link";
import { CalendarX2, Compass } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function EventsNotFound() {
  return (
    <main className="flex flex-1 items-center justify-center bg-background px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <div className="flex size-20 items-center justify-center rounded-full bg-brand-soft text-brand shadow-sm dark:bg-brand/15 dark:text-brand-accent">
          <CalendarX2 className="size-9" />
        </div>

        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          We couldn&apos;t find those events
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          The page you are looking for may have been moved or the link may be
          incorrect. Browse the latest community initiatives instead.
        </p>

        <Link
          href="/events"
          className={cn(
            buttonVariants({ size: "lg" }),
            "mt-8 h-11 rounded-full bg-brand px-6 text-brand-foreground shadow-sm hover:bg-brand/90",
          )}
        >
          <Compass className="size-4" />
          Browse events
        </Link>
      </div>
    </main>
  );
}
