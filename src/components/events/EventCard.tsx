import { IEventCard } from "@/types";
import { CalendarDays, Mail, MapPin } from "lucide-react";
import Image from "next/image";


interface IEventCardProps {
    event: IEventCard;
}
const EventCard = ({event} : IEventCardProps) => {
    // const [imageError, setImageError] = useState(false);
    return (
        <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                {event.imageUrl && (
                  <div className="relative aspect-video w-full overflow-hidden bg-muted">
                    <Image
                      src={event.imageUrl}
                      height={500}
                      width={800}
                      alt={event.title || "Initiative preview"}
                    //   onError={() => setImageError(true)}
                      className="size-full object-cover"
                    />
                    {event.category && (
                      <span className="absolute top-3 left-3 rounded-md bg-brand px-2.5 py-1 text-xs font-bold tracking-wide text-brand-foreground shadow-sm">
                        {event.category}
                      </span>
                    )}
                  </div>
                )}
                <div className="space-y-3 p-5 sm:p-6">
                  <h3 className="text-xl font-bold text-foreground">
                    {event.title || "Untitled Initiative"}
                  </h3>
                  <div className="flex flex-wrap gap-4 text-xs font-medium text-muted-foreground sm:text-sm">
                    {event.date && (
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="size-4 text-brand" />
                        {event.date}
                      </span>
                    )}
                    {event.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="size-4 text-brand" />
                        {event.location}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="size-4 text-brand" />
                      {event.organizerEmail}
                    </span>
                  </div>
                  {event.description && (
                    <p className="line-clamp-3 text-sm text-muted-foreground">
                      {event.description}
                    </p>
                  )}
                </div>
              </div>
    );
};

export default EventCard;