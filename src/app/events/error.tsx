"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Compass, RotateCcw, ServerCrash } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function EventsError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex flex-1 items-center justify-center bg-background px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <div className="flex size-20 items-center justify-center rounded-full bg-brand-soft text-brand shadow-sm dark:bg-brand/15 dark:text-brand-accent">
          <ServerCrash className="size-9" />
        </div>

        <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Unable to load events
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          We couldn&apos;t reach the events service. Please check your connection
          and try again in a moment.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button
            type="button"
            onClick={() => retry()}
            size="lg"
            className="h-11 rounded-full bg-brand px-6 text-brand-foreground shadow-sm hover:bg-brand/90"
          >
            <RotateCcw className="size-4" />
            Try again
          </Button>
          <Link
            href="/events"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "h-11 rounded-full px-6",
            )}
          >
            <Compass className="size-4" />
            Browse events
          </Link>
        </div>
      </div>
    </main>
  );
}
