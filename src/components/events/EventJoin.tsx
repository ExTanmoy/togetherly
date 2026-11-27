"use client";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { IEventDetails } from "@/types";
import { Card, CardContent, CardHeader } from "../ui/card";
import { HandHeart, Check, Mail, ShieldCheck, UserRound } from "lucide-react";
import { Badge } from "../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Separator } from "../ui/separator";
import { authClient } from "@/lib/auth.client";
import { useEffect, useState } from "react";
import { getTokenFromClient } from "@/lib/getTokenFromClient";
import {
  showErrorToast,
  showInfoToast,
  showSuccessToast,
} from "@/components/custom-toast";

const EventJoin = ({ event }: { event: IEventDetails }) => {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const getOrganizerName = (): string => {
    const savedName = event.organizerName?.trim();
    if (savedName) return savedName;

    const email = event.organizerEmail?.trim();
    if (email) {
      const localPart = email.split("@")[0];
      if (localPart) {
        return localPart.charAt(0).toUpperCase() + localPart.slice(1);
      }
    }
    return "Togetherly Admin";
  };

  const organizerName = getOrganizerName();
  const organizerEmail = event.organizerEmail?.trim() || null;

  const organizerInitials =
    organizerName
      .split(" ")
      .filter(Boolean)
      .map((part) => part.charAt(0))
      .slice(0, 2)
      .join("")
      .toUpperCase() || "TA";

  const [isJoined, setIsJoined] = useState(false);
  const [joinedDocId, setJoinedDocId] = useState<string | null>(null); // joined-user document_id
  // Added state to block double-clicks on submit and handle error messages.
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    const checkJoinedStatus = async () => {
      if (!user?.email || !event?._id) {
        setIsChecking(false);
        return;
      }

      try {
        const token = await getTokenFromClient();
        const checkRes = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/joined/check?eventId=${event._id}&email=${encodeURIComponent(user.email)}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        if (checkRes.ok) {
          const checkData = await checkRes.json();
          setIsJoined(Boolean(checkData.joined));

          // "If the user has already joined, the _id of the joined-user document is retrieved and stored in the state for deletion."

          if (checkData.joined) {
            const listRes = await fetch(
              `${process.env.NEXT_PUBLIC_API_URL}/joined/${encodeURIComponent(user.email)}`,
              {
                headers: {
                  Authorization: `Bearer ${token}`,
                },
              },
            );
            if (listRes.ok) {
              const joinedList = await listRes.json();
              const matchedDoc = Array.isArray(joinedList)
                ? joinedList.find((item) => item.eventId === event._id)
                : null;

              if (matchedDoc?._id) {
                setJoinedDocId(matchedDoc._id);
              }
            }
          }
        }
      } catch (error) {
        console.error("Failed to check join status:", error);
      } finally {
        setIsChecking(false);
      }
    };
    checkJoinedStatus();
  }, [user?.email, event?._id]);

  const handleJoined = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!user?.email) {
      console.log("Please sign in first");
      setErrorMessage("Please log in first to join this event.");
      showErrorToast(
        "Sign in required",
        "Please log in first to join this event.",
      );
      return false;
    }

    // Prevented duplicate POST /join calls if the user has already joined.
    if (isJoined || isSubmitting) {
      return false;
    }

    const joinedData = {
      userName: user?.name ?? "",
      email: user?.email,
      userJoinDate: new Date().toISOString(),
      eventId: event._id,
      title: event.title,
      category: event.category,
      date: event.date,
      location: event.location,
      imageUrl: event.imageUrl,
      organizerEmail: event.organizerEmail,
    };

    try {
      setIsSubmitting(true);
      const token = await getTokenFromClient();

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/joined`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(joinedData),
      });

      // Handle text/error instead of calling res.json() directly when !res.ok to prevent a SyntaxError on HTML error pages.
      if (!res.ok) {
        const errorText = await res.text();
        console.error("Server error response:", res.status, errorText);
        setErrorMessage("Could not join event. Please try again.");
        showErrorToast(
          "Could not join event",
          "Something went wrong while joining. Please try again.",
        );
        return false;
      }

      const joinedDatabase = await res.json();
      console.log("Joined data:", joinedDatabase);

      // If save successfully, isJoined is set to true.
      setIsJoined(true);

      // After rejoining, the insertedId returned by MongoDB is stored in the joinedDocId state (allowing immediate unjoining without a page refresh).
      if (joinedDatabase?.insertedId) {
        setJoinedDocId(joinedDatabase.insertedId);
      }

      showSuccessToast(
        "You joined this event!",
        `"${event.title}" has been added to your joined events.`,
      );

      return true;
    } catch (error) {
      console.error("Failed to join event:", error);
      setErrorMessage("Network or server error occurred.");
      showErrorToast(
        "Could not join event",
        "A network or server error occurred. Please try again.",
      );
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleUnjoin = async () => {
    setErrorMessage(null);

    if (!user?.email || !event?._id) {
      setErrorMessage("Please sign in first to unjoin this event.");
      showErrorToast(
        "Sign in required",
        "Please log in first to leave this event.",
      );
      return;
    }

    if (!isJoined || isSubmitting) {
      return;
    }

    // Verifying whether joinedDocId is found before sending the delete request.
    if (!joinedDocId) {
      setErrorMessage(
        "Joined record ID not found. Please refresh and try again.",
      );
      showErrorToast(
        "Could not leave event",
        "We couldn't find your join record. Please refresh and try again.",
      );
      return;
    }

    try {
      setIsSubmitting(true);
      const token = await getTokenFromClient();

      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/joined/${joinedDocId}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) {
        const errorText = await res.text();
        console.error("Unjoin server error:", res.status, errorText);
        setErrorMessage("Could not unjoin event. Please try again.");
        showErrorToast(
          "Could not leave event",
          "Something went wrong while leaving. Please try again.",
        );
        return;
      }

      const data = await res.json();
      console.log("Unjoined data:", data);

      // After a successful unjoin, set isJoined to false & set joinedDocId to null to show 'Join Event' again.
      setIsJoined(false);
      setJoinedDocId(null);

      showInfoToast("Event left", `You have left "${event.title}".`);
    } catch (error) {
      console.error("Failed to unjoin event:", error);
      setErrorMessage("Network or server error occurred while unjoining.");
      showErrorToast(
        "Could not leave event",
        "A network or server error occurred. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  // join / unjoin toggle
  const handleToggleJoin = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (isJoined) {
      await handleUnjoin();
    } else {
      await handleJoined(e);
    }
  };

  return (
    <div>
      <aside className="lg:col-span-1">
        <div className="space-y-5 lg:sticky lg:top-24">
          {/* Organizer Card */}
          <Card className="border-border/70 shadow-sm">
            <CardHeader className="pb-0">
              <div className="flex items-center justify-between gap-3">
                <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-muted-foreground">
                  <UserRound className="size-4 text-brand" />
                  Organizer
                </h2>
                <Badge
                  variant="outline"
                  className="h-6 rounded-full border-brand/25 bg-brand-soft px-2.5 text-[11px] font-bold text-brand dark:border-brand/30 dark:bg-brand/15 dark:text-brand-accent"
                >
                  Organizer
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="pt-4">
              <div className="flex items-center gap-3">
                <Avatar size="lg" className="size-12 border border-brand/20">
                  <AvatarImage
                    src="/images/icon-profile.svg"
                    alt={organizerName}
                  />
                  <AvatarFallback className="bg-brand-soft text-sm font-bold text-brand dark:bg-brand/15 dark:text-brand-accent">
                    {organizerInitials}
                  </AvatarFallback>
                </Avatar>

                <div className="min-w-0">
                  <p className="truncate font-bold text-foreground">
                    {organizerName}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                    <ShieldCheck className="size-3.5 shrink-0 text-brand" />
                    Verified community host
                  </p>
                </div>
              </div>

              <Separator className="my-4 bg-border/70" />

              {organizerEmail ? (
                <a
                  href={`mailto:${organizerEmail}`}
                  className="group flex min-w-0 items-center gap-2.5 rounded-xl border border-border/60 bg-muted/30 px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:border-brand/25 hover:bg-brand-soft/50 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 dark:hover:bg-brand/10 dark:hover:text-brand-accent"
                >
                  <Mail className="size-4 shrink-0 text-brand" />
                  <span className="truncate">{organizerEmail}</span>
                </a>
              ) : (
                <p className="flex items-center gap-2.5 rounded-xl border border-border/60 bg-muted/30 px-3 py-2.5 text-sm text-muted-foreground">
                  <Mail className="size-4 shrink-0 text-muted-foreground/60" />
                  <span>Contact information not available</span>
                </p>
              )}
            </CardContent>
          </Card>

          {/* Action Card */}
          <Card className="overflow-hidden border-brand/20 bg-linear-to-br from-brand-soft/80 via-card to-card shadow-sm dark:border-brand/25 dark:from-brand/10 dark:via-card dark:to-card">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-brand text-brand-foreground shadow-sm shadow-brand/20">
                  <HandHeart className="size-5" />
                </span>
                <div>
                  <h2 className="text-lg font-bold leading-tight text-foreground">
                    Join this initiative
                  </h2>
                  <p className="text-xs text-muted-foreground">
                    Volunteers are welcome
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                Spend a few meaningful hours with your community and help make
                this event a success.
              </p>

              <Separator className="my-5 bg-border/70" />

              {/* EventJoin Button */}

              <div className="space-y-3">
                <Button
                  type="button"
                  // Button disabled while loading, submitting.
                  disabled={isPending || isChecking || isSubmitting}
                  variant={isJoined ? "outline" : "default"}
                  onClick={handleToggleJoin}
                  aria-pressed={isJoined}
                  className={cn(
                    "h-12 w-full rounded-xl text-base font-bold shadow-sm transition-all duration-200",
                    isJoined
                      ? "border-brand/30 bg-brand-soft text-brand hover:bg-brand-soft-2 dark:border-brand/30 dark:bg-brand/15 dark:text-brand-accent dark:hover:bg-brand/25"
                      : "bg-brand text-brand-foreground shadow-brand/20 hover:bg-brand/90 hover:shadow-md",
                  )}
                >
                  {isChecking ? (
                    <>Checking...</>
                  ) : isJoined ? (
                    <>
                      <Check className="size-5" />
                      {isSubmitting ? "Unjoining..." : "Joined"}
                    </>
                  ) : (
                    <>
                      <HandHeart className="size-5" />
                      {isSubmitting ? "Joining..." : "Join Event"}
                    </>
                  )}
                </Button>

                {/* display error massage in ui if have */}
                {errorMessage && (
                  <p className="text-center text-xs font-medium text-destructive">
                    {errorMessage}
                  </p>
                )}

                <p className="text-center text-xs leading-relaxed text-muted-foreground">
                  By joining, you agree to follow the volunteer guidelines.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </aside>
    </div>
  );
};

export default EventJoin;
