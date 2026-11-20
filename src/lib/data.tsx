import { IEventCard } from "@/types";

// Data fetching function with error handling and safe parsing
export default async function getEvents(): Promise<IEventCard[]> {
  const res = await fetch("http://localhost:5000/events", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to load events");
  }

  const data = await res.json();
  return Array.isArray(data) ? data : data.events ?? [];
}