import Link from "next/link";
import { ArrowRight, Calendar, Leaf } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative w-full overflow-hidden bg-linear-to-br from-brand-soft via-background to-brand-soft-2 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-900"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 size-72 rounded-full bg-brand-soft-2/50 blur-3xl" />
        <Leaf
          className="absolute -right-16 top-1/2 size-80 -translate-y-1/2 rotate-15 text-brand/10 md:dark:text-green-400 sm:size-112"
          strokeWidth={0.8}
        />
        <Leaf
          className="absolute -bottom-16 right-1/3 size-52 rotate-[-35deg] text-brand-accent/10 md:dark:text-green-400"
          strokeWidth={1}
        />
        <Leaf
          className="absolute left-1/2 top-10 hidden size-40 rotate-190 text-brand/5 md:dark:text-green-400 sm:block"
          strokeWidth={1}
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <h1
            id="hero-heading"
            className="text-5xl font-bold leading-[1.05] tracking-tight text-brand dark:text-green-400 sm:text-6xl lg:text-7xl"
          >
            Togetherly
          </h1>

          <p className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
            <span className="text-brand dark:text-green-400">Small actions. Stronger </span>
            <span className="text-brand-accent dark:text-green-400">communities.</span>
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Join local events, support social causes, and be a part of positive change in your
            community.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/events"
              className={cn(
                buttonVariants({ size: "lg" }),
                "h-12 gap-2 rounded-full bg-brand px-6 text-base text-brand-foreground shadow-sm hover:bg-brand/90",
              )}
            >
              <Calendar className="size-5" />
              Explore Events
              <ArrowRight className="size-4" />
            </Link>

            <Link
              href="/events/create"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-12 gap-2 rounded-full border-brand/40 bg-transparent px-6 text-base text-brand dark:text-green-400 hover:bg-brand-soft hover:text-brand",
              )}
            >
              <Leaf className="size-4" />
              Create Event
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
