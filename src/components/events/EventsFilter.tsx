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
] as TEventCategory[];

type FilterCategory = "All Events" | TEventCategory;

interface EventsFilterProps {
  events: IEventCard[];
}

export default function EventsFilter({ events }: EventsFilterProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>("All Events");
  const [searchQuery, setSearchQuery] = useState("");

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredEvents = events.filter((event) => {
    const matchesCategory =
      selectedCategory === "All Events" || event.category === selectedCategory;

    const matchesSearch =
      !normalizedQuery ||
      event.title.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <section className="w-full">
        <div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="font-semibold text-foreground">Explore by Interest</h2>

            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Find what inspires you →"
              aria-label="Search events"
              className="w-full rounded-full border border-border bg-background px-4 py-1.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-brand focus:outline-none sm:w-64"
            />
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
            {searchQuery.trim()
              ? `No upcoming events found for "${searchQuery.trim()}"${
                  selectedCategory !== "All Events"
                    ? ` in "${selectedCategory}"`
                    : ""
                }.`
              : `No upcoming events found for "${selectedCategory}".`}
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