import type { IEventCard } from "@/types";

// Local-time "YYYY-MM-DD" key, avoiding UTC shifts from toISOString().
export function getLocalDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Returns a valid "YYYY-MM-DD" key, or null for missing/invalid dates.
export function getEventDateKey(value: unknown): string | null {
  if (typeof value !== "string") return null;

  const key = value.slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return null;

  const year = Number(key.slice(0, 4));
  const month = Number(key.slice(5, 7));
  const day = Number(key.slice(8, 10));
  const parsed = new Date(year, month - 1, day);

  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return null;
  }

  return key;
}

// Keeps events dated today or later, soonest first, with an optional limit.
export function getUpcomingEvents(
  events: IEventCard[] | null | undefined,
  today: string,
  limit?: number,
): IEventCard[] {
  const upcomingEvents = (events ?? [])
    .reduce<{ event: IEventCard; dateKey: string }[]>((acc, event) => {
      const dateKey = getEventDateKey(event.date);
      if (dateKey !== null && dateKey >= today) acc.push({ event, dateKey });
      return acc;
    }, [])
    .sort((a, b) => a.dateKey.localeCompare(b.dateKey))
    .map(({ event }) => event);

  return typeof limit === "number"
    ? upcomingEvents.slice(0, limit)
    : upcomingEvents;
}
