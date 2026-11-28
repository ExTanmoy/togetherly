import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Home, SearchX } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page not found — Togetherly",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center bg-background px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-xl flex-col items-center text-center">
        <div className="flex size-20 items-center justify-center rounded-full bg-brand-soft text-brand shadow-sm dark:bg-brand/15 dark:text-brand-accent">
          <SearchX className="size-9" />
        </div>

        <p className="mt-6 text-xs font-bold uppercase tracking-wider text-brand-accent dark:text-brand">
          404 — Page not found
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          The page you are looking for may have been moved, removed, or the link
          may be incorrect.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className={cn(
              buttonVariants({ size: "lg" }),
              "h-11 rounded-full bg-brand px-6 text-brand-foreground shadow-sm hover:bg-brand/90",
            )}
          >
            <Home className="size-4" />
            Back home
          </Link>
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
