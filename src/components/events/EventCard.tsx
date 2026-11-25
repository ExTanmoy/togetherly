import { IEventCard } from "@/types";
import { CalendarDays, Mail, MapPin, Pencil, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Badge } from "../ui/badge";

export type EventCardVariant = "default" | "joined" | "manage";

interface IEventCardProps {
  event: IEventCard;
  variant?: EventCardVariant;
  joinedDate?: string;
  onEdit?: (event: IEventCard) => void;
  onDelete?: (event: IEventCard) => void;
}

const EventCard = ({
  event,
  variant = "default",
  joinedDate,
  onEdit,
  onDelete,
}: IEventCardProps) => {
  const joinedEventId = (event as IEventCard & { eventId?: string }).eventId;
  const resolvedEventId =
    variant === "joined"
      ? (joinedEventId ?? event._id ?? "")
      : (event._id ?? joinedEventId ?? "");

const eventHref = resolvedEventId ? `/events/${resolvedEventId}` : "/events";
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      {event.imageUrl && (
        <div className="relative aspect-video w-full overflow-hidden bg-muted">
          <Image
            src={event.imageUrl}
            height={500}
            width={800}
            alt={event.title || "Initiative preview"}
            className="size-full object-cover"
          />
          {event.category && (
            <span className="absolute top-3 left-3 rounded-md bg-brand px-2.5 py-1 text-xs font-bold tracking-wide text-brand-foreground shadow-sm">
              {event.category}
            </span>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between space-y-3 p-5 sm:p-6">
        <div className="space-y-3">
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
            {variant !== "joined" && event.organizerEmail && (
              <span className="inline-flex items-center gap-1.5">
                <Mail className="size-4 text-brand" />
                {event.organizerEmail}
              </span>
            )}
          </div>

          {variant === "joined" ? (
            <div className="space-y-1.5">
              <Badge className="bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300">
                Joined {joinedDate}
              </Badge>
            </div>
          ) : (
            event.description && (
              <p className="line-clamp-3 text-sm text-muted-foreground">
                {event.description}
              </p>
            )
          )}
        </div>

        {/* Bottom Actions */}
        <div className="pt-2">
          {variant === "manage" ? (
            <div className="flex items-center gap-2">
              <Link
                href={eventHref}
                className="flex-1 rounded-lg bg-muted px-3 py-2 text-center text-xs font-semibold text-foreground transition-colors hover:bg-muted/80"
              >
                View
              </Link>
              <button
                type="button"
                onClick={() => onEdit?.(event)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand/10 px-3 py-2 text-xs font-semibold text-brand transition-colors hover:bg-brand/20"
              >
                <Pencil className="size-3.5" />
                Edit
              </button>
              <button
                type="button"
                onClick={() => onDelete?.(event)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-destructive/10 px-3 py-2 text-xs font-semibold text-destructive transition-colors hover:bg-destructive/20"
              >
                <Trash2 className="size-3.5" />
                Delete
              </button>
            </div>
          ) : (
            <Link
              href={eventHref}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand/90"
            >
              <span>View Event</span>
              <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventCard;
