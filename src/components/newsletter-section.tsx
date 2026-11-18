import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";

export function NewsletterSection() {
  return (
    <section className="w-full bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        
        {/* Main Card Container */}
        <div className="relative overflow-hidden rounded-[2.5rem] border border-border/60 bg-gradient-to-br from-brand-soft/50 via-background to-brand-soft-2/30 px-6 py-16 shadow-sm sm:px-12 sm:py-20 text-center">
          
          {/* Decorative Glow Effects */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -left-20 -top-20 size-72 rounded-full bg-brand/10 blur-3xl" />
            <div className="absolute -bottom-20 -right-20 size-72 rounded-full bg-brand-accent/10 blur-3xl" />
          </div>

          <div className="relative z-10 mx-auto max-w-2xl">
            {/* Eyebrow */}
            <span className="text-sm font-bold uppercase tracking-widest text-brand-accent">
              Stay Connected
            </span>
            
            {/* Title */}
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl">
              Subscribe to Our Community
            </h2>
            
            {/* Description */}
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              Stay updated on upcoming community initiatives, winter relief campaigns, and local environmental activities happening around you.
            </p>

            {/* Form */}
            <form 
              className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center" 
            >
              <div className="relative w-full max-w-md">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  className="h-12 w-full rounded-full border-border/80 bg-background/80 pl-6 pr-4 text-base shadow-sm backdrop-blur-sm focus-visible:ring-brand"
                  required
                />
              </div>
              <Button
                type="submit"
                className="h-12 w-full rounded-full bg-brand px-8 text-base font-semibold text-brand-foreground shadow-md transition-all hover:-translate-y-0.5 hover:bg-brand/90 sm:w-auto"
              >
                <Send className="mr-2 size-5" />
                Subscribe
              </Button>
            </form>

            {/* Microcopy */}
            <p className="mt-4 text-xs font-medium text-muted-foreground">
              We respect your inbox. No unwanted emails, and you can unsubscribe whenever you wish.
            </p>
          </div>
          
        </div>
      </div>
    </section>
  );
}