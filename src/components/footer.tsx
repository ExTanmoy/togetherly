import Link from "next/link";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { 
  MapPin, 
  Leaf, 
  Calendar, 
  Sparkles, 
  Settings, 
  Users, 
  Heart,
  Globe,
  ArrowRight,
  ShieldCheck
} from "lucide-react";

async function CurrentYear() {
  "use cache";
  return <span>{new Date().getFullYear()}</span>;
}

export function Footer() {
  return (
    <footer className="relative w-full border-t border-brand/20 bg-linear-to-b from-brand-soft/10 via-background to-brand-soft/20 dark:from-background dark:to-background overflow-hidden">
      
      {/* Decorative ambient background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-brand/5 blur-3xl pointer-events-none rounded-full" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          
          {/* Column 1: Brand & Description */}
          <div className="flex flex-col gap-6 lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 w-fit group">
              <div className="flex size-11 items-center justify-center rounded-2xl bg-brand text-brand-foreground shadow-md transition-transform duration-300 group-hover:scale-105">
                <Leaf className="size-6" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-brand">
                Togetherly
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground pr-2">
              A community-driven event management platform empowering everyday citizens to create, join, and track impactful social development drives.
            </p>
            <div className="flex items-center gap-2 text-xs font-semibold text-brand-accent bg-brand-soft/50 dark:bg-brand/10 px-3 py-1.5 rounded-full w-fit border border-brand/20">
              <MapPin className="size-3.5 text-brand" />
              Dhaka, Bangladesh • Nationwide Impact
            </div>
            
            {/* Social Links with Modern Pill Style */}
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { icon: FaFacebook, href: "#", label: "Facebook" },
                { icon: FaSquareXTwitter, href: "#", label: "Twitter" },
                { icon: FaInstagram, href: "#", label: "Instagram" },
                { icon: FaLinkedin, href: "#", label: "LinkedIn" },
              ].map(({ icon: Icon, href, label }, idx) => (
                <Link
                  key={idx}
                  href={href}
                  className="flex size-9 items-center justify-center rounded-xl bg-muted/60 text-muted-foreground transition-all duration-200 hover:bg-brand hover:text-brand-foreground hover:shadow-sm"
                >
                  <Icon className="size-4" />
                  <span className="sr-only">{label}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Column 2: Explore Platform */}
          <div className="flex flex-col gap-5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-foreground/80 flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-brand" />
              Explore Platform
            </h3>
            <ul className="flex flex-col gap-3">
              {[
                { label: "Upcoming Events", href: "/events", icon: Calendar },
                { label: "Create an Event", href: "/events/create", icon: Sparkles },
                { label: "Manage My Events", href: "/events/manage", icon: Settings },
                { label: "My Joined Events", href: "/events/joined", icon: Users },
              ].map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <li key={idx}>
                    <Link 
                      href={item.href} 
                      className="group flex items-center justify-between text-sm text-muted-foreground transition-all duration-200 hover:text-brand hover:translate-x-1"
                    >
                      <span className="flex items-center gap-2.5">
                        <IconComponent className="size-4 text-brand/60 transition-colors group-hover:text-brand" />
                        {item.label}
                      </span>
                      <ArrowRight className="size-3.5 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 text-brand" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Column 3: Active Causes (Themed Dots) */}
          <div className="flex flex-col gap-5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-foreground/80 flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-brand-accent" />
              Active Causes
            </h3>
            <ul className="flex flex-col gap-3">
              {[
                { title: "Winter Clothes & Blanket Relief", color: "bg-brand" },
                { title: "City Clean-up & Waste Segregation", color: "bg-brand-accent" },
                { title: "Urban Tree Plantation Drives", color: "bg-emerald-500" },
                { title: "Underprivileged Meal Sharing", color: "bg-teal-500" },
                { title: "Free Medical & Health Camps", color: "bg-green-600" },
              ].map((cause, idx) => (
                <li key={idx}>
                  <Link 
                    href="#" 
                    className="group flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-brand"
                  >
                    <span className={`size-2 rounded-full ${cause.color} shrink-0 transition-transform duration-200 group-hover:scale-125`} />
                    <span className="line-clamp-1">{cause.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Community Spirit Card */}
          <div className="flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-foreground/80 flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-emerald-600" />
              Community Spirit
            </h3>
            
            <div className="relative rounded-2xl border border-brand/20 bg-brand-soft/30 dark:bg-card/50 p-5 backdrop-blur-sm shadow-sm flex flex-col gap-3">
              <div className="flex items-center gap-2 text-brand font-semibold text-xs">
                <Globe className="size-4 text-brand-accent" />
                <span>100% Volunteer Driven</span>
              </div>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Every small action counts. Connect with local volunteers and turn compassion into direct community aid.
              </p>
              <div className="pt-1 flex items-center gap-1.5 text-[11px] font-medium text-brand">
                <ShieldCheck className="size-3.5" /> Verified Impact Platform
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground text-center sm:text-left">
        © <CurrentYear /> Togetherly. Built with care for community service and social development.
      </p>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
            Made with <Heart className="size-3.5 fill-emerald-500 text-emerald-500 animate-pulse" /> for a greener tomorrow
          </p>
        </div>
        
      </div>
    </footer>
  );
}