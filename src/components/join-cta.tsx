import Image from "next/image";
import Link from "next/link";
import { Sparkles, Heart, Leaf, Music, ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function JoinCTA() {
  return (
    <section className="relative w-full overflow-hidden bg-background py-16 sm:py-24">
      
      {/* Top Tagline */}
      <div className="mx-auto mb-10 flex max-w-7xl items-start justify-end px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="flex items-center gap-3 text-brand-accent">
          <Sparkles className="size-8" />
          <span className="text-sm font-bold uppercase tracking-[0.2em] leading-tight text-right">
            Be the <br /> Change
          </span>
        </div>
      </div>

      {/* Main Card Container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-border/50 bg-card px-6 py-20 shadow-xl sm:px-12 sm:py-28 lg:px-20 lg:py-32">
          
          {/* Decorative Background Elements */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            {/* Left Green Blob */}
            <div className="absolute -left-16 top-1/2 h-64 w-48 -translate-y-1/2 rounded-full bg-brand-soft/80 blur-2xl sm:h-80 sm:w-64" />
            <Heart className="absolute left-10 top-1/2 size-24 -translate-y-1/2 rotate-12 text-brand/10 sm:size-32" strokeWidth={1} />
            
            {/* Right Green Blob */}
            <div className="absolute -right-16 -top-16 h-72 w-72 rounded-full bg-brand-accent/10 blur-3xl sm:h-96 sm:w-96" />
            <Leaf className="absolute -right-8 top-12 size-40 -rotate-45 text-brand/5 sm:size-56" strokeWidth={0.8} />
            
            {/* Floating Avatars & Icons */}
            {/* Top Left Avatar */}
            <div className="absolute left-[10%] top-[20%] hidden sm:block">
              <div className="rounded-full border-4 border-brand-accent/30 p-1">
                <Image
                  src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=150&q=80"
                  alt="Volunteer"
                  width={64}
                  height={64}
                  className="rounded-full object-cover"
                />
              </div>
            </div>

            {/* Bottom Left Avatar */}
            <div className="absolute bottom-[20%] left-[15%] hidden md:block">
              <div className="rounded-full border-4 border-brand-soft-2/50 p-1">
                <Image
                  src="https://plus.unsplash.com/premium_photo-1663088645528-2535809cc4d4?auto=format&fit=crop&w=150&q=80"
                  alt="Volunteer"
                  width={56}
                  height={56}
                  className="rounded-full object-cover"
                />
              </div>
            </div>

            {/* Top Right Avatar */}
            <div className="absolute right-[15%] top-[25%] hidden md:block">
              <div className="rounded-full border-4 border-brand/20 p-1">
                <Image
                  src="https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=150&q=80"
                  alt="Volunteer"
                  width={60}
                  height={60}
                  className="rounded-full object-cover"
                />
              </div>
            </div>

            {/* Bottom Right Avatar */}
            <div className="absolute bottom-[15%] right-[10%] hidden sm:block">
              <div className="rounded-full border-4 border-brand-accent/40 p-1">
                <Image
                  src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=150&q=80"
                  alt="Volunteer"
                  width={72}
                  height={72}
                  className="rounded-full object-cover"
                />
              </div>
            </div>
            
            {/* Floating Icons */}
            <Music className="absolute bottom-[30%] right-[25%] size-10 text-brand-accent/40" />
            <Sparkles className="absolute left-[25%] top-[15%] size-6 text-brand/30" />
          </div>

          {/* Main Content */}
          <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
            <h2 className="text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Join Togetherly
            </h2>
            
            <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
              People use Togetherly to find local causes, meet like-minded volunteers, step out of their comfort zones, and create a lasting impact, together. Joining is completely free.
            </p>

            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
              <Link
                href="/signup"
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-14 rounded-full bg-brand px-8 text-base font-semibold text-brand-foreground shadow-md transition-transform hover:-translate-y-0.5 hover:bg-brand/90 sm:text-lg"
                )}
              >
                Sign up for free
                <ArrowRight className="ml-2 size-5" />
              </Link>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}