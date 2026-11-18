import Image from "next/image";
import { MapPin } from "lucide-react";
import communityData from "@/data/community-action.json";
import { CommunityActionCard} from "@/types";

const data = communityData as CommunityActionCard[];

export function CommunityAction() {
  return (
    <section className="w-full bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header section */}
        <div className="mx-auto max-w-3xl text-center">
            <Image
                    src="/images/icon-camera.svg"
                    alt=""
                    width={40}
                    height={40}
                    className="size-9 sm:size-10 mx-auto block"
                  />
          <h2 className="text-sm font-bold uppercase tracking-widest text-brand-accent mt-2">
            LOCAL IMPACT STORIES
          </h2>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Care in Motion, Change in Every Corner
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Discover inspiring community projects, volunteer efforts, and small acts of kindness making a lasting difference.
          </p>
        </div>

        {/* Masonary style grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {data.map((card) => (
            <div
              key={card.id}
              className="group relative aspect-4/3 w-full overflow-hidden rounded-2xl bg-muted sm:aspect-square lg:aspect-4/3"
            >
              {/* Image */}
              <Image
                src={card.image}
                alt={card.alt}
                fill
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />

              {/* Card content */}
              <div className="absolute inset-x-0 bottom-0 flex flex-col items-start p-5 sm:p-6">
                {/* Badge */}
                <span className="mb-2 inline-flex items-center rounded-md bg-brand px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-foreground shadow-sm">
                  {card.badge}
                </span>
                
                {/* Title */}
                <h3 className="text-xl font-bold text-white sm:text-2xl">
                  {card.title}
                </h3>
                
                {/* Location */}
                <div className="mt-2 flex items-center gap-1.5 text-sm font-medium text-gray-200">
                  <MapPin className="size-4 text-brand-accent" />
                  {card.location}
                </div>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}