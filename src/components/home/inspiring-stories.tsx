import Image from "next/image";
import { MapPin } from "lucide-react";

export function InspiringStories() {
  return (
    <section className="w-full bg-background py-16 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-16 lg:mb-24">
          <div className="max-w-xl">
            <h2 className="text-sm font-bold uppercase tracking-widest text-brand-accent mb-3">
              STORIES THAT INSPIRE
            </h2>
            <h3 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl md:leading-[1.15]">
              Together, We Make Every Little Act Matter
            </h3>
          </div>
          <p className="max-w-md text-base leading-relaxed text-muted-foreground md:pb-2">
            Every helping hand creates a story worth sharing. Discover how ordinary people are bringing hope, kindness, and positive change to communities across Dhaka.
          </p>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8 lg:gap-12">
          
          {/* Card 1 */}
          <div className="group relative flex flex-col">
            {/* Offset Background Block */}
            <div className="absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 rounded-2xl bg-brand-soft transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:translate-y-1 sm:group-hover:translate-x-2 sm:group-hover:translate-y-2" />
            
            {/* Main Image Container */}
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-muted border border-border/50 z-10 shadow-sm">
              <Image
                src="https://images.unsplash.com/photo-1599059813005-11265ba4b4ce?auto=format&fit=crop&w=1200&q=85"
                alt="Volunteers sorting food donations for families"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>

            {/* Content Below Image */}
            <div className="relative z-10 mt-6 flex flex-col flex-1 bg-background pt-2">
              <span className="text-xs font-bold tracking-wider text-brand-accent uppercase mb-2">
                FOOD & HUMANITY
              </span>
              <h4 className="text-xl font-bold text-foreground sm:text-2xl group-hover:text-brand transition-colors duration-300">
                Sharing Meals, Spreading Hope
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground flex-1">
                A simple meal can make someone&apos;s day brighter. Discover how our volunteers come together to share fresh meals, support struggling families, and make sure no neighbor is left behind.
              </p>
              <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-brand">
                <MapPin className="size-4" />
                Old Dhaka, Bangladesh
              </div>
            </div>
          </div>

          {/* Card 2 (Staggered down on desktop) */}
          <div className="group relative flex flex-col md:mt-16">
            {/* Offset Background Block */}
            <div className="absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 rounded-2xl bg-brand-soft transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:translate-y-1 sm:group-hover:translate-x-2 sm:group-hover:translate-y-2" />
            
            {/* Main Image Container */}
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-muted border border-border/50 z-10 shadow-sm">
              <Image
                src="https://images.unsplash.com/photo-1758272133786-ee98adcc6837?auto=format&fit=crop&w=1200&q=85"
                alt="A diverse group of friends smiling together outdoors"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>

            {/* Content Below Image */}
            <div className="relative z-10 mt-6 flex flex-col flex-1 bg-background pt-2">
              <span className="text-xs font-bold tracking-wider text-brand-accent uppercase mb-2">
                COMMUNITY & CONNECTION
              </span>
              <h4 className="text-xl font-bold text-foreground sm:text-2xl group-hover:text-brand transition-colors duration-300">
                The Power of Coming Together
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground flex-1">
                Real change begins when people unite for a common purpose. Meet the passionate volunteers building stronger connections, creating friendships, and inspiring others through small acts of kindness.
              </p>
              <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-brand">
                <MapPin className="size-4" />
                Mirpur, Dhaka
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group relative flex flex-col">
            {/* Offset Background Block */}
            <div className="absolute inset-0 translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 rounded-2xl bg-brand-soft transition-transform duration-500 ease-out group-hover:translate-x-1 group-hover:translate-y-1 sm:group-hover:translate-x-2 sm:group-hover:translate-y-2" />
            
            {/* Main Image Container */}
            <div className="relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-muted border border-border/50 z-10 shadow-sm">
              <Image
                src="https://images.unsplash.com/photo-1758599668186-c47df67d025d?auto=format&fit=crop&w=1200&q=85"
                alt="Community volunteers cleaning up a green public space"
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>

            {/* Content Below Image */}
            <div className="relative z-10 mt-6 flex flex-col flex-1 bg-background pt-2">
              <span className="text-xs font-bold tracking-wider text-brand-accent uppercase mb-2">
                GREEN EARTH INITIATIVE
              </span>
              <h4 className="text-xl font-bold text-foreground sm:text-2xl group-hover:text-brand transition-colors duration-300">
                A Greener Tomorrow Starts Today
              </h4>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground flex-1">
                A cleaner environment is everyone&apos;s responsibility. Join the inspiring journey of local volunteers working together to remove waste, protect green spaces, and build a healthier future for the next generation.
              </p>
              <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-brand">
                <MapPin className="size-4" />
                Dhanmondi, Dhaka
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}