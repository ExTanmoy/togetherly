"use client";

import { toast } from "sonner";
import { CheckCircle2, XCircle, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";

// Custom Success Toast
export const showSuccessToast = (title: string, description?: string) => {
  toast.custom((t) => (
    <div
      className={cn(
        "flex w-full max-w-[356px] items-center gap-4 rounded-2xl border border-brand/20 bg-background p-4 shadow-lg transition-all",
        "dark:border-brand/30 dark:bg-zinc-950"
      )}
    >
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand dark:bg-brand/20 dark:text-brand-accent">
        <CheckCircle2 className="size-6" />
      </div>
      <div className="flex flex-col">
        <h3 className="text-sm font-bold text-foreground">{title}</h3>
        {description && (
          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        )}
      </div>
      {/* Optional decorative leaf */}
      <Leaf className="absolute -right-2 -top-2 size-12 rotate-12 text-brand/5 pointer-events-none" />
    </div>
  ));
};

// Custom Error Toast
export const showErrorToast = (title: string, description?: string) => {
  toast.custom((t) => (
    <div
      className={cn(
        "flex w-full max-w-[356px] items-center gap-4 rounded-2xl border border-destructive/20 bg-background p-4 shadow-lg transition-all",
        "dark:border-destructive/30 dark:bg-zinc-950"
      )}
    >
      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <XCircle className="size-6" />
      </div>
      <div className="flex flex-col">
        <h3 className="text-sm font-bold text-foreground">{title}</h3>
        {description && (
          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        )}
      </div>
    </div>
  ));
};