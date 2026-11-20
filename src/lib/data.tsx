import { IEventCard } from "@/types";
import { cacheLife, cacheTag } from "next/cache";

export default async function getEvents(): Promise<IEventCard[]> {
  "use cache";
  cacheLife("minutes"); 
  cacheTag("events");

  const res = await fetch("http://localhost:5000/events");

  if (!res.ok) {
    throw new Error("Failed to load events");
  }

  const data = await res.json();
  return Array.isArray(data) ? data : data.events ?? [];
}