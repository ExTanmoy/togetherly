"use client";

import { useState } from "react";
import { Check, HandHeart } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function EventJoinButton() {
  const [isJoined, setIsJoined] = useState(false);

  return (
    <div className="space-y-3">
      <Button
        type="button"
        variant={isJoined ? "outline" : "default"}
        onClick={() => setIsJoined((joined) => !joined)}
        aria-pressed={isJoined}
        className={cn(
          "h-12 w-full rounded-xl text-base font-bold shadow-sm transition-all duration-200",
          isJoined
            ? "border-brand/30 bg-brand-soft text-brand hover:bg-brand-soft-2 dark:border-brand/30 dark:bg-brand/15 dark:text-brand-accent dark:hover:bg-brand/25"
            : "bg-brand text-brand-foreground shadow-brand/20 hover:bg-brand/90 hover:shadow-md",
        )}
      >
        {isJoined ? (
          <>
            <Check className="size-5" />
            Joined
          </>
        ) : (
          <>
            <HandHeart className="size-5" />
            Join Event
          </>
        )}
      </Button>

      <p className="text-center text-xs leading-relaxed text-muted-foreground">
        By joining, you agree to follow the volunteer guidelines.
      </p>
    </div>
  );
}
