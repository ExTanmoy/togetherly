"use client";

import EventCard from "@/components/events/EventCard";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { IEventCard, TEventCategory } from "@/types";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { revalidateEventsCache } from "./actions/revalidateEventsCache";
import { getTokenFromClient } from "@/lib/getTokenFromClient";
import {
  showDestructiveToast,
  showErrorToast,
  showSuccessToast,
} from "@/components/custom-toast";

const EVENT_CATEGORIES: TEventCategory[] = [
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
];

interface ManageEventsListProps {
  initialEvents: IEventCard[];
}

export default function ManageEventsList({
  initialEvents,
}: ManageEventsListProps) {
  const [events, setEvents] = useState<IEventCard[]>(initialEvents);

  // Edit Dialog State
  const [editingEvent, setEditingEvent] = useState<IEventCard | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    category: "Cleanup" as TEventCategory,
    date: "",
    location: "",
    imageUrl: "",
    description: "",
  });
  const [isUpdating, setIsUpdating] = useState(false);

  // Delete AlertDialog State
  const [deletingEvent, setDeletingEvent] = useState<IEventCard | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Open Edit Modal & populate form
  const handleEdit = (event: IEventCard) => {
    setEditingEvent(event);
    setFormData({
      title: event.title || "",
      category: (event.category as TEventCategory) || "Cleanup",
      date: event.date || "",
      location: event.location || "",
      imageUrl: event.imageUrl || "",
      description: event.description || "",
    });
  };

  // Submit Updated Event
  const handleUpdateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEvent?._id) return;

    setIsUpdating(true);
    try {
      const token = await getTokenFromClient();
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/event/${editingEvent._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify(formData),
        },
      );

      if (!res.ok) {
        throw new Error("Failed to update event");
      }

      // Update local state immediately
      setEvents((prev) =>
        prev.map((item) =>
          item._id === editingEvent._id ? { ...item, ...formData } : item,
        ),
      );
      setEditingEvent(null);
      showSuccessToast(
        "Event updated",
        `"${formData.title}" has been saved.`,
      );

      try {
        await revalidateEventsCache(editingEvent._id);
      } catch (revalidateError) {
        console.error("Failed to revalidate events cache:", revalidateError);
      }
    } catch (error) {
      console.error("Error updating event:", error);
      showErrorToast(
        "Update failed",
        "We couldn't save your changes. Please try again.",
      );
    } finally {
      setIsUpdating(false);
    }
  };

  // Open Delete Confirmation Modal
  const handleDelete = (event: IEventCard) => {
    setDeletingEvent(event);
  };

  // Confirm Delete Action
  const handleConfirmDelete = async () => {
    if (!deletingEvent?._id) return;

    setIsDeleting(true);
    try {
      const token = await getTokenFromClient();
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/event/${deletingEvent._id}`, 
        {
          method: "DELETE",
          headers: {
          Authorization: `Bearer ${token}`,
          },
        });

      if (!res.ok) {
        throw new Error("Failed to delete event");
      }

      // Remove deleted event from UI
      setEvents((prev) =>
        prev.filter((item) => item._id !== deletingEvent._id),
      );
      setDeletingEvent(null);
      showDestructiveToast(
        "Event deleted",
        `"${deletingEvent.title}" has been removed.`,
      );

      try {
        await revalidateEventsCache(deletingEvent._id);
      } catch (revalidateError) {
        console.error("Failed to revalidate events cache:", revalidateError);
      }
    } catch (error) {
      console.error("Error deleting event:", error);
      showErrorToast(
        "Delete failed",
        "We couldn't delete this event. Please try again.",
      );
    } finally {
      setIsDeleting(false);
    }
  };

  // date format
  const getLocalDateString = (offsetDays = 0) => {
    const date = new Date();
    date.setDate(date.getDate() + offsetDays);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };
  const minDate = getLocalDateString(0);

  return (
    <>
      {events.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-12 text-center">
          <p className="text-muted-foreground">
            You haven&apos;t created any events yet.
          </p>
          <Link
            href="/events/create"
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-brand-foreground transition-colors hover:bg-brand/90"
          >
            <Plus className="size-4" />
            Create Your First Event
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event, index) => (
            <EventCard
              key={event._id ?? `${event.title}-${index}`}
              event={event}
              variant="manage"
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* Edit Event Dialog */}
      <Dialog
        open={Boolean(editingEvent)}
        onOpenChange={(open) => !open && setEditingEvent(null)}
      >
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Edit Event</DialogTitle>
            <DialogDescription>
              Update the details of your initiative and save changes.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleUpdateSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Event Title</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                required
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <select
                  id="category"
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      category: e.target.value as TEventCategory,
                    })
                  }
                  className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  {EVENT_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  min={minDate}
                  value={formData.date || ""}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, date: e.target.value }))
                  }
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Location</Label>
              <Input
                id="location"
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="imageUrl">Cover Image URL</Label>
              <Input
                id="imageUrl"
                type="url"
                value={formData.imageUrl}
                onChange={(e) =>
                  setFormData({ ...formData, imageUrl: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                rows={4}
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                required
              />
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditingEvent(null)}
                disabled={isUpdating}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isUpdating}
                className="bg-brand text-brand-foreground hover:bg-brand/90"
              >
                {isUpdating ? "Saving..." : "Save Changes"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation AlertDialog */}
      <AlertDialog
        open={Boolean(deletingEvent)}
        onOpenChange={(open) => !open && setDeletingEvent(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this event?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete{" "}
              <span className="font-semibold text-foreground">
                &ldquo;{deletingEvent?.title}&rdquo;
              </span>
              ? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
