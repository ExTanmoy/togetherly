"use client";

import EventCard from "@/components/events/EventCard";
import { IEventCard, TEventCategory } from "@/types";
import { useState } from "react";

const EVENT_CATEGORIES = [
  "All Events",
  "Donation",
  "Cleanup",
  "Plantation",
  "Education",
  "Tech Literacy",
  "Senior Care",
  "Animal Welfare",
  "Health Camp",
  "Food Drive",
  "Winter Relief",
] as const;

type FilterCategory = (typeof EVENT_CATEGORIES)[number] | TEventCategory;

interface EventsFilterProps {
  events: IEventCard[]; 
}

export default function EventsFilter({ events }: EventsFilterProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>("All Events");

  const filteredEvents =
    selectedCategory === "All Events"
      ? events
      : events.filter((event) => event.category === selectedCategory);

  return (
    <>
      <section className="w-full">
        <div>
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-foreground">Explore by Interest</h2>
            <span className="hidden text-sm text-muted-foreground sm:inline">
              Find what inspires you →
            </span>
          </div>

          <div className="m-4 flex flex-wrap gap-2">
            {EVENT_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={
                    isActive
                      ? "rounded-full bg-brand px-4 py-1.5 text-sm font-medium text-brand-foreground transition-colors"
                      : "rounded-full border border-transparent bg-muted px-4 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-brand-soft hover:text-foreground"
                  }
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {!filteredEvents || filteredEvents.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-border p-12 text-center">
          <p className="text-muted-foreground">
            No upcoming events found for &ldquo;{selectedCategory}&rdquo;.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredEvents.map((event, index) => (
            <EventCard
              key={event._id ?? `${event.title}-${index}`}
              event={event}
            />
          ))}
        </div>
      )}
    </>
  );
}