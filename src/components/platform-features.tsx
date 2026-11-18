import { Users, CalendarCheck, ShieldCheck, Compass } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    title: "Community-Led Initiatives",
    description:
      "Empower local citizens to organize impactful drives, from winter clothing distributions to local cleanups.",
    icon: Users,
    iconColor: "text-emerald-600 dark:text-emerald-400",
    iconBg: "bg-emerald-50 dark:bg-emerald-500/10",
  },
  {
    title: "Seamless Participation",
    description:
      "Discover and join verified social causes with just a single click. Connect directly with community leaders.",
    icon: CalendarCheck,
    iconColor: "text-indigo-600 dark:text-indigo-400",
    iconBg: "bg-indigo-50 dark:bg-indigo-500/10",
  },
  {
    title: "Event Management Hub",
    description:
      "Organizers get full control to manage, update, and track volunteer participation for their created events.",
    icon: ShieldCheck,
    iconColor: "text-teal-600 dark:text-teal-400",
    iconBg: "bg-teal-50 dark:bg-teal-500/10",
  },
  {
    title: "Curated Upcoming Events",
    description:
      "Our smart date filters ensure you only discover active, future initiatives that truly need your support.",
    icon: Compass,
    iconColor: "text-amber-600 dark:text-amber-400",
    iconBg: "bg-amber-50 dark:bg-amber-500/10",
  },
];

export function PlatformFeatures() {
  return (
    <section className="w-full bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header section */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-sm font-bold uppercase tracking-widest text-brand dark:text-brand-accent">
            Platform Features
          </h2>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Built for Community Action
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            A seamless platform connecting compassionate individuals with direct, local community initiatives. Small actions create a stronger tomorrow.
          </p>
        </div>

        {/* Feature card */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={cn(
                  "group relative flex flex-col rounded-2xl border border-border/60 bg-card p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:bg-zinc-900/50",
                  "hover:border-brand/30 dark:hover:border-brand/50"
                )}
              >
                {/* Icon container */}
                <div
                  className={cn(
                    "mb-5 inline-flex size-12 items-center justify-center rounded-xl",
                    feature.iconBg
                  )}
                >
                  <Icon className={cn("size-6", feature.iconColor)} />
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-foreground">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
}