"use client";

import { toast } from "sonner";
import {
  CheckCircle2,
  Info,
  Leaf,
  Trash2,
  XCircle,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastVariant = "success" | "error" | "info" | "destructive";

interface ToastStyle {
  icon: LucideIcon;
  border: string;
  iconWrap: string;
}

// Shared visual language with the event-creation toast, with a color cue per outcome.
const TOAST_STYLES: Record<ToastVariant, ToastStyle> = {
  success: {
    icon: CheckCircle2,
    border: "border-brand/20 dark:border-brand/30",
    iconWrap: "bg-brand-soft text-brand dark:bg-brand/20 dark:text-brand-accent",
  },
  error: {
    icon: XCircle,
    border: "border-destructive/20 dark:border-destructive/30",
    iconWrap: "bg-destructive/10 text-destructive",
  },
  info: {
    icon: Info,
    border: "border-sky-500/20 dark:border-sky-400/30",
    iconWrap: "bg-sky-500/10 text-sky-600 dark:bg-sky-400/10 dark:text-sky-400",
  },
  destructive: {
    icon: Trash2,
    border: "border-destructive/20 dark:border-destructive/30",
    iconWrap: "bg-destructive/10 text-destructive",
  },
};

// Base custom toast. Defaults to the existing success style.
export const showToast = (
  title: string,
  description?: string,
  variant: ToastVariant = "success",
) => {
  const { icon: Icon, border, iconWrap } = TOAST_STYLES[variant];

  toast.custom(() => (
    <div
      className={cn(
        "flex w-full max-w-89 items-center gap-4 rounded-2xl border bg-background p-4 shadow-lg transition-all",
        "dark:bg-zinc-950",
        border,
      )}
    >
      <div
        className={cn(
          "flex size-10 shrink-0 items-center justify-center rounded-full",
          iconWrap,
        )}
      >
        <Icon className="size-6" />
      </div>
      <div className="flex flex-col">
        <h3 className="text-sm font-bold text-foreground">{title}</h3>
        {description && (
          <p className="mt-1 text-xs text-muted-foreground">{description}</p>
        )}
      </div>
      {/* Optional decorative leaf */}
      {variant === "success" && (
        <Leaf className="pointer-events-none absolute -right-2 -top-2 size-12 rotate-12 text-brand/5" />
      )}
    </div>
  ));
};

// Custom Success Toast
export const showSuccessToast = (title: string, description?: string) =>
  showToast(title, description, "success");

// Custom Error Toast
export const showErrorToast = (title: string, description?: string) =>
  showToast(title, description, "error");

// Neutral / informational toast (e.g. signing out or leaving an event)
export const showInfoToast = (title: string, description?: string) =>
  showToast(title, description, "info");

// Destructive confirmation toast (e.g. deleting an event)
export const showDestructiveToast = (title: string, description?: string) =>
  showToast(title, description, "destructive");
