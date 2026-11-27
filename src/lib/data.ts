import { cacheLife, cacheTag } from "next/cache";
import type { EventFetchResult, IEventCard, IEventDetails } from "@/types";
// import { getTokenFromServer } from "./getTokenFromServer";



const EVENTS_API_URL = process.env.EVENTS_API_URL || "http://localhost:5000";


function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}


// All events
export default async function getEvents(): Promise<IEventCard[]> {
  "use cache";
  cacheLife("seconds");
  cacheTag("events");

  const res = await fetch(`${EVENTS_API_URL}/events`);

  if (!res.ok) {
    throw new Error("Failed to load events");
  }

  const data = await res.json();
  return Array.isArray(data) ? data : (data.events ?? []);
}



// event by ID
export async function getEventById(id: string): Promise<EventFetchResult> {
  try {
    // const token = await getTokenFromServer()

    const res = await fetch(
      `${EVENTS_API_URL}/event/${encodeURIComponent(id)}`, {
        // headers: {
        //   Authorization: `Bearer ${token}`
        // },
        cache: "no-store"
      }  
    );

    if (res.status === 404) return { status: "not-found" };
    if (!res.ok) return { status: "error" };

    const payload: unknown = await res.json();
    const raw = isRecord(payload) && "event" in payload ? payload.event : payload;
      

    if (!isRecord(raw) || typeof raw.title !== "string") {
      return { status: "not-found" };
    }

    return { status: "success", event: raw as unknown as IEventDetails };
  } catch {
    return { status: "error" };
  }
}