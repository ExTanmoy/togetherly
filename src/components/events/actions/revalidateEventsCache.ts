"use server";

import { revalidateTag, revalidatePath } from "next/cache";

export async function revalidateEventsCache(eventId?: string) {
  revalidateTag("events", "max");
  if (eventId) {
    revalidateTag(`event-${eventId}`, "max");
  }
  revalidatePath("/events");
  revalidatePath("/events/manage");
}