"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Loader2,
  Lock,
  LogIn,
  Save,
  UserRound,
} from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { showErrorToast, showSuccessToast } from "@/components/custom-toast";
import { authClient } from "@/lib/auth.client";
import { cn } from "@/lib/utils";

type SessionUser = typeof authClient.$Infer.Session.user;

interface ProfileFormValues {
  name: string;
  image: string;
}

type FormErrors = Partial<Record<keyof ProfileFormValues, string>>;

const NAME_MIN = 2;
const NAME_MAX = 60;

function isValidImageUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function validateProfile(values: ProfileFormValues): FormErrors {
  const errors: FormErrors = {};
  const name = values.name.trim();

  if (name.length < NAME_MIN) {
    errors.name = `Please enter at least ${NAME_MIN} characters.`;
  } else if (name.length > NAME_MAX) {
    errors.name = `Name must be ${NAME_MAX} characters or fewer.`;
  }

  const image = values.image.trim();
  if (image && !isValidImageUrl(image)) {
    errors.image =
      "Enter a valid image URL starting with http:// or https://.";
  }

  return errors;
}

function getInitials(name: string) {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .map((part) => part.charAt(0))
      .slice(0, 2)
      .join("")
      .toUpperCase() || "U"
  );
}

function ProfileLoading() {
  return (
    <main
      className="relative min-h-screen bg-background py-10 sm:py-16"
      role="status"
      aria-label="Loading your profile"
    >
      <span className="sr-only">Loading your profile...</span>

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <div className="h-8 w-32 animate-pulse rounded-full bg-muted" />
          <div className="h-3 w-28 animate-pulse rounded-full bg-muted" />
        </div>

        <div className="overflow-hidden rounded-2xl border border-border/80 shadow-xl sm:rounded-3xl">
          <div className="border-b border-border/60 bg-brand-soft p-6 sm:p-8 dark:bg-brand/10">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className="size-20 animate-pulse rounded-full bg-muted/70" />
              <div className="space-y-3">
                <div className="h-6 w-28 animate-pulse rounded-full bg-muted/70" />
                <div className="h-8 w-48 animate-pulse rounded-lg bg-muted/70" />
                <div className="h-4 w-56 max-w-full animate-pulse rounded-full bg-muted/70" />
              </div>
            </div>
          </div>

          <div className="space-y-6 p-6 sm:p-8">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="space-y-2">
                <div className="h-4 w-28 animate-pulse rounded-full bg-muted" />
                <div className="h-11 w-full animate-pulse rounded-lg bg-muted" />
                <div className="h-3 w-64 max-w-full animate-pulse rounded-full bg-muted" />
              </div>
            ))}

            <div className="flex flex-col gap-3 border-t border-border/70 pt-5 sm:flex-row sm:justify-end">
              <div className="h-11 w-full animate-pulse rounded-xl bg-muted sm:w-24" />
              <div className="h-11 w-full animate-pulse rounded-xl bg-muted sm:w-24" />
              <div className="h-11 w-full animate-pulse rounded-xl bg-muted sm:w-36" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function SignedOutPrompt() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-md flex-col items-center text-center">
        <div className="flex size-16 items-center justify-center rounded-full bg-brand-soft text-brand shadow-sm dark:bg-brand/15 dark:text-brand-accent">
          <UserRound className="size-7" />
        </div>

        <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          Sign in to edit your profile
        </h1>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
          You need an account to update your display name and profile photo.
        </p>

        <Link
          href="/login"
          className={cn(
            buttonVariants({ size: "lg" }),
            "mt-6 h-11 rounded-full bg-brand px-6 text-brand-foreground shadow-sm hover:bg-brand/90",
          )}
        >
          <LogIn className="size-4" />
          Go to login
        </Link>
      </div>
    </main>
  );
}

function ProfileFormCard({
  user,
  onSaved,
}: {
  user: SessionUser;
  onSaved: () => Promise<void>;
}) {
  const initialName = user.name ?? "";
  const initialImage = user.image ?? "";

  const [form, setForm] = useState<ProfileFormValues>({
    name: initialName,
    image: initialImage,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const displayName = form.name.trim() || user.name?.trim() || "User";
  const previewImage = form.image.trim();
  const isDirty =
    form.name.trim() !== initialName.trim() ||
    form.image.trim() !== initialImage.trim();

  const updateField = (field: keyof ProfileFormValues, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleReset = () => {
    setForm({ name: initialName, image: initialImage });
    setErrors({});
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateProfile(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      showErrorToast(
        "Check your details",
        "Please fix the highlighted fields and try again.",
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const { error } = await authClient.updateUser({
        name: form.name.trim(),
        image: form.image.trim() || null,
      });

      if (error) {
        showErrorToast(
          "Profile update failed",
          error.message || "We could not save your changes. Please try again.",
        );
        return;
      }

      setForm({ name: form.name.trim(), image: form.image.trim() });
      await onSaved();
      showSuccessToast(
        "Profile updated",
        "Your name and profile photo are now up to date.",
      );
    } catch (error) {
      console.error("Profile update error:", error);
      showErrorToast(
        "Profile update failed",
        "Something went wrong. Please check your connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="overflow-hidden rounded-2xl border-border/80 shadow-xl sm:rounded-3xl">
      <CardHeader className="relative overflow-hidden border-b border-border/60 bg-brand-soft p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-6 -bottom-8 opacity-10 dark:opacity-5">
          <UserRound className="size-44 text-brand" />
        </div>

        <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center">
          <Avatar className="size-20 border border-brand/20 shadow-sm">
            {previewImage ? (
              <AvatarImage
                src={previewImage}
                alt={displayName}
                referrerPolicy="no-referrer"
              />
            ) : null}
            <AvatarFallback className="bg-brand-soft-2 text-xl font-bold text-brand dark:bg-brand/20 dark:text-brand-accent">
              {getInitials(displayName)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand dark:bg-brand/20 dark:text-brand-foreground">
              <UserRound className="size-3.5" />
              Your Profile
            </div>
            <CardTitle className="mt-2 truncate text-2xl font-extrabold text-foreground sm:text-3xl">
              {displayName}
            </CardTitle>
            <CardDescription className="mt-1 truncate">
              {user.email}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-6 sm:p-8">
        <form onSubmit={handleSubmit} noValidate className="space-y-6">
          <FieldGroup>
            <Field data-invalid={Boolean(errors.name)}>
              <FieldLabel htmlFor="name">
                <UserRound className="size-4 text-brand" />
                Display name
              </FieldLabel>
              <Input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                maxLength={NAME_MAX}
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={
                  errors.name ? "name-hint name-error" : "name-hint"
                }
                required
                className="h-11 border-border/80 bg-background/50 text-base shadow-xs transition-colors focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand dark:bg-input/20 md:text-sm"
              />
              <FieldDescription id="name-hint">
                2–60 characters. This is the name shown on your profile and
                events.
              </FieldDescription>
              <FieldError id="name-error">{errors.name}</FieldError>
            </Field>

            <Field>
              <FieldLabel htmlFor="email">
                <Lock className="size-4 text-brand" />
                Email
              </FieldLabel>
              <Input
                id="email"
                name="email"
                type="email"
                value={user.email}
                disabled
                readOnly
                aria-describedby="email-hint"
                className="h-11 cursor-not-allowed border-dashed border-border bg-muted/60 text-muted-foreground select-none"
              />
              <FieldDescription id="email-hint">
                Your email is used for sign-in and can&apos;t be changed here.
              </FieldDescription>
            </Field>

            <Field data-invalid={Boolean(errors.image)}>
              <FieldLabel htmlFor="image">
                <UserRound className="size-4 text-brand" />
                Profile image URL
              </FieldLabel>
              <Input
                id="image"
                name="image"
                type="url"
                autoComplete="url"
                value={form.image}
                onChange={(event) => updateField("image", event.target.value)}
                placeholder="https://example.com/photo.jpg"
                aria-invalid={Boolean(errors.image)}
                aria-describedby={
                  errors.image ? "image-hint image-error" : "image-hint"
                }
                className="h-11 border-border/80 bg-background/50 text-base shadow-xs transition-colors focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand dark:bg-input/20 md:text-sm"
              />
              <FieldDescription id="image-hint">
                Leave empty to use your initials. Must start with http:// or
                https://.
              </FieldDescription>
              <FieldError id="image-error">{errors.image}</FieldError>
            </Field>
          </FieldGroup>

          <div className="flex flex-col gap-3 border-t border-border/70 pt-5 sm:flex-row sm:items-center sm:justify-end">
            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "h-11 w-full rounded-xl px-5 sm:w-auto",
              )}
            >
              Cancel
            </Link>
            <Button
              type="button"
              variant="outline"
              onClick={handleReset}
              disabled={!isDirty || isSubmitting}
              className="h-11 w-full rounded-xl px-5 sm:w-auto"
            >
              Reset
            </Button>
            <Button
              type="submit"
              disabled={!isDirty || isSubmitting}
              className="h-11 w-full rounded-xl bg-brand px-6 text-brand-foreground shadow-sm hover:bg-brand/90 sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="size-4" />
                  Save changes
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

export default function ProfilePage() {
  const { data: session, isPending, refetch } = authClient.useSession();
  const user = session?.user;

  if (isPending) {
    return <ProfileLoading />;
  }

  if (!user) {
    return <SignedOutPrompt />;
  }

  return (
    <main className="relative min-h-screen bg-background py-10 sm:py-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 overflow-hidden">
        <div className="absolute left-1/2 -top-20 -translate-x-1/2 size-162.5 rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute right-10 top-20 size-72 rounded-full bg-brand-accent/5 blur-2xl" />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="sr-only">Edit your profile</h1>
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-brand-soft hover:text-brand"
          >
            <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>Back to Home</span>
          </Link>

          <span className="hidden text-xs font-semibold tracking-wider text-muted-foreground uppercase sm:inline-block">
            Account Settings
          </span>
        </div>

        <ProfileFormCard key={user.id} user={user} onSaved={refetch} />
      </div>
    </main>
  );
}
