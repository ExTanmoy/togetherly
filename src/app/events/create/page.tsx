"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Sparkles,
  Type,
  Tag,
  CalendarDays,
  MapPin,
  Image as ImageIcon,
  AlignLeft,
  Mail,
  Rocket,
  ShieldCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  Trees,
  Snowflake,
  Trash2,
  Utensils,
  GraduationCap,
  Heart,
  Laptop,
  HeartHandshake,
  HeartPulse,
  PawPrint,
  X,
} from "lucide-react";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { toast } from "sonner"
import { showErrorToast, showSuccessToast } from "@/components/custom-toast";

// Cause Category definitions
const CATEGORIES = [
  {
    value: "Donation",
    label: "Donation",
    icon: HeartHandshake,
    badge: "Relief",
  },
  { value: "Cleanup", label: "Cleanup", icon: Trash2, badge: "Environment" },
  { value: "Plantation", label: "Plantation", icon: Trees, badge: "Eco" },
  {
    value: "Winter Relief",
    label: "Winter Relief",
    icon: Snowflake,
    badge: "Warmth",
  },
  {
    value: "Food Drive",
    label: "Food Drive",
    icon: Utensils,
    badge: "Nutrition",
  },
  {
    value: "Health Camp",
    label: "Health Camp",
    icon: HeartPulse,
    badge: "Wellness",
  },
  {
    value: "Education",
    label: "Education",
    icon: GraduationCap,
    badge: "Youth",
  },
  {
    value: "Animal Welfare",
    label: "Animal Welfare",
    icon: PawPrint,
    badge: "New",
  },
  { value: "Senior Care", label: "Senior Care", icon: Heart, badge: "New" },
  {
    value: "Tech Literacy",
    label: "Tech Literacy",
    icon: Laptop,
    badge: "New",
  },
];

// Quick-pick curated image presets
const QUICK_PICK_IMAGES = [
  {
    name: "Winter",
    label: "Winter",
    icon: Snowflake,
    url: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80",
    description: "Winter clothes & blanket drive",
  },
  {
    name: "Cleanup",
    label: "Cleanup",
    icon: Trash2,
    url: "https://images.unsplash.com/photo-1618477461853-cf6ed80faba5?auto=format&fit=crop&w=1200&q=80",
    description: "Community cleanup action",
  },
  {
    name: "Trees",
    label: "Trees",
    icon: Trees,
    url: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80",
    description: "Tree planting & green drive",
  },
  {
    name: "Food",
    label: "Food Drive",
    icon: Utensils,
    url: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=1200&q=80",
    description: "Food distribution",
  },
  {
    name: "Education",
    label: "Education",
    icon: GraduationCap,
    url: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80",
    description: "Youth literacy & books",
  },
];

export default function CreateEventPage() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    date: "",
    location: "",
    imageUrl: "",
    description: "",
    organizerEmail: "organizer@togetherly.com", //chk
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [activeQuickPick, setActiveQuickPick] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "imageUrl") {
      setImageError(false);
      setActiveQuickPick(null);
    }
  };

  const handleCategoryChange = (val: string | null) => {
    if (val) {
      setFormData((prev) => ({ ...prev, category: val }));
    }
  };

  const handleQuickPick = (item: (typeof QUICK_PICK_IMAGES)[0]) => {
    setFormData((prev) => ({ ...prev, imageUrl: item.url }));
    setActiveQuickPick(item.name);
    setImageError(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch("http://localhost:5000/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      console.log(data);

      if (res.ok) {
        setIsSuccess(true);
      }

      showSuccessToast(
        "Event Published Successfully!", 
        "Your initiative is now live. Volunteers can start joining soon."
      );
    } catch (error) {
      console.error("Error submitting form:", error);
      showErrorToast(
        "Failed to publish event", 
        "Something went wrong. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormData({
      title: "",
      category: "",
      date: "",
      location: "",
      imageUrl: "",
      description: "",
      organizerEmail: "organizer@togetherly.com",
    });
    setIsSuccess(false);
    setActiveQuickPick(null);
    setImageError(false);
  };

  return (
    <main className="relative min-h-screen bg-background py-10 sm:py-16">
      {/* Decorative ambient background accents */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-96 overflow-hidden">
        <div className="absolute left-1/2 -top-20 -translate-x-1/2 size-[650px] rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute right-10 top-20 size-72 rounded-full bg-brand-accent/5 blur-2xl" />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        {/* 1. Top Navigation */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/events"
            className="group inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-brand-soft hover:text-brand"
          >
            <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>Back to Events</span>
          </Link>

          <span className="hidden text-xs font-semibold tracking-wider text-muted-foreground uppercase sm:inline-block">
            Step 1 of 1 • Community Action
          </span>
        </div>

        {/* Success Screen after publish */}
        {isSuccess ? (
          <Card className="overflow-hidden border-border/80 shadow-xl transition-all">
            <div className="border-b border-border/60 bg-brand-soft/80 p-8 text-center sm:p-12">
              <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-brand text-brand-foreground shadow-lg shadow-brand/20">
                <CheckCircle2 className="size-8" />
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/30 bg-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand dark:bg-brand/20 dark:text-brand-foreground">
                <Sparkles className="size-3.5" />
                Initiative Published
              </span>
              <h2 className="mt-3 text-2xl font-extrabold text-foreground sm:text-3xl">
                Ready to Make an Impact!
              </h2>
              <p className="mx-auto mt-2 max-w-lg text-sm text-muted-foreground sm:text-base">
                Your community drive has been successfully created. Neighbors
                and volunteers can now discover and join your initiative.
              </p>
            </div>

            <CardContent className="space-y-6 p-6 sm:p-8">
              {/* Event card preview */}
              <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
                {formData.imageUrl && !imageError && (
                  <div className="relative aspect-video w-full overflow-hidden bg-muted">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={formData.imageUrl}
                      alt={formData.title || "Initiative preview"}
                      className="size-full object-cover"
                    />
                    {formData.category && (
                      <span className="absolute top-3 left-3 rounded-md bg-brand px-2.5 py-1 text-xs font-bold tracking-wide text-brand-foreground shadow-sm">
                        {formData.category}
                      </span>
                    )}
                  </div>
                )}
                <div className="space-y-3 p-5 sm:p-6">
                  <h3 className="text-xl font-bold text-foreground">
                    {formData.title || "Untitled Initiative"}
                  </h3>
                  <div className="flex flex-wrap gap-4 text-xs font-medium text-muted-foreground sm:text-sm">
                    {formData.date && (
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="size-4 text-brand" />
                        {formData.date}
                      </span>
                    )}
                    {formData.location && (
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="size-4 text-brand" />
                        {formData.location}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5">
                      <Mail className="size-4 text-brand" />
                      {formData.organizerEmail}
                    </span>
                  </div>
                  {formData.description && (
                    <p className="line-clamp-3 text-sm text-muted-foreground">
                      {formData.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link href="/events" className="flex-1">
                  <Button
                    variant="default"
                    className="h-11 w-full bg-brand text-brand-foreground hover:bg-brand/90"
                  >
                    <ExternalLink className="mr-2 size-4" />
                    Browse Upcoming Events
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  onClick={handleReset}
                  className="h-11 flex-1 border-border"
                >
                  Create Another Drive
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          /* Main Create Event Form Card */
          <Card className="overflow-hidden rounded-2xl border-border/80 shadow-xl transition-shadow duration-300 hover:shadow-2xl sm:rounded-3xl">
            {/* 2. Card Header (Themed Background) */}
            <CardHeader className="relative overflow-hidden border-b border-border/60 bg-brand-soft p-6 sm:p-8">
              {/* Subtle top decoration watermark */}
              <div className="pointer-events-none absolute -right-6 -bottom-8 opacity-10 dark:opacity-5">
                <Sparkles className="size-44 text-brand" />
              </div>

              <div className="relative z-10 space-y-3">
                {/* Badge/Tag */}
                <div className="inline-flex items-center gap-1.5 rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand dark:bg-brand/20 dark:text-brand-foreground">
                  <Sparkles className="size-3.5" />
                  <span>Start a Movement</span>
                </div>

                {/* Title */}
                <h1 className="text-2xl font-extrabold tracking-tight text-brand sm:text-3xl lg:text-4xl">
                  Organize an Impactful Drive
                </h1>

                {/* Subtitle */}
                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Bring your community together. Outline your goals, set the
                  date, and let&apos;s create positive change together.
                </p>
              </div>
            </CardHeader>

            {/* 3. Form Body */}
            <CardContent className="p-6 sm:p-8">
              <form onSubmit={handleSubmit} className="space-y-7">
                {/* Field 1: Title */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label
                      htmlFor="title"
                      className="flex items-center gap-2 text-sm font-semibold text-foreground"
                    >
                      <Type className="size-4 text-brand" />
                      <span>Initiative Name</span>
                      <span className="text-destructive">*</span>
                    </Label>
                    <span className="text-xs text-muted-foreground">
                      Clear & catchy
                    </span>
                  </div>
                  <Input
                    id="title"
                    name="title"
                    required
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="e.g., Winter Warmth Blanket Drive"
                    className="h-11 border-border/80 bg-background/50 text-base shadow-xs transition-colors focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand dark:bg-input/20 md:text-sm"
                  />
                </div>

                {/* Fields 2 & 3: Category & Date (Side by Side) */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {/* Field 2: Category */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="category"
                      className="flex items-center gap-2 text-sm font-semibold text-foreground"
                    >
                      <Tag className="size-4 text-brand" />
                      <span>Cause Category</span>
                      <span className="text-destructive">*</span>
                    </Label>

                    <Select
                      value={formData.category}
                      onValueChange={handleCategoryChange}
                      required
                    >
                      <SelectTrigger
                        id="category"
                        className="h-11 w-full border-border/80 bg-background/50 text-base shadow-xs focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand dark:bg-input/20 md:text-sm"
                      >
                        <SelectValue placeholder="Select a cause..." />
                      </SelectTrigger>
                      <SelectContent className="border-border bg-popover shadow-lg">
                        {CATEGORIES.map((cat) => {
                          const IconComp = cat.icon;
                          return (
                            <SelectItem
                              key={cat.value}
                              value={cat.value}
                              className="flex items-center gap-2 py-2"
                            >
                              <div className="flex items-center gap-2.5">
                                <IconComp className="size-4 text-brand" />
                                <span>{cat.label}</span>
                                {cat.badge === "New" && (
                                  <span className="rounded-full bg-brand/15 px-1.5 py-0.5 text-[10px] font-bold text-brand dark:bg-brand/25 dark:text-brand-foreground">
                                    NEW
                                  </span>
                                )}
                              </div>
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Field 3: Date */}
                  <div className="space-y-2">
                    <Label
                      htmlFor="date"
                      className="flex items-center gap-2 text-sm font-semibold text-foreground"
                    >
                      <CalendarDays className="size-4 text-brand" />
                      <span>Scheduled Date</span>
                      <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="date"
                      name="date"
                      type="date"
                      required
                      // using ref for date error in browser
                      ref={(el) => {
                        if (el) {
                          const tomorrow = new Date();
                          // tomorrow.setDate(tomorrow.getDate() + 1); // setting tomorrow date

                          // creating local timezone format
                          const year = tomorrow.getFullYear();
                          const month = String(
                            tomorrow.getMonth() + 1,
                          ).padStart(2, "0");
                          const day = String(tomorrow.getDate()).padStart(
                            2,
                            "0",
                          );

                          el.min = `${year}-${month}-${day}`;
                        }
                      }}
                      value={formData.date}
                      onChange={handleInputChange}
                      className="h-11 border-border/80 bg-background/50 text-base shadow-xs transition-colors focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand [color-scheme:light] dark:bg-input/20 dark:[color-scheme:dark] md:text-sm"
                    />
                    <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Clock className="size-3 text-brand" />
                      <span>Must be a future date</span>
                    </p>
                  </div>
                </div>

                {/* Field 4: Location */}
                <div className="space-y-2">
                  <Label
                    htmlFor="location"
                    className="flex items-center gap-2 text-sm font-semibold text-foreground"
                  >
                    <MapPin className="size-4 text-brand" />
                    <span>Meeting Point / Venue</span>
                    <span className="text-destructive">*</span>
                  </Label>
                  <Input
                    id="location"
                    name="location"
                    required
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="e.g., Dhanmondi Lake, Dhaka"
                    className="h-11 border-border/80 bg-background/50 text-base shadow-xs transition-colors focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand dark:bg-input/20 md:text-sm"
                  />
                </div>

                {/* Field 5: Cover Image URL & Quick-picks */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <Label
                      htmlFor="imageUrl"
                      className="flex items-center gap-2 text-sm font-semibold text-foreground"
                    >
                      <ImageIcon className="size-4 text-brand" />
                      <span>Cover Image URL</span>
                      <span className="text-destructive">*</span>
                    </Label>
                    {formData.imageUrl && (
                      <button
                        type="button"
                        onClick={() => {
                          setFormData((prev) => ({ ...prev, imageUrl: "" }));
                          setActiveQuickPick(null);
                        }}
                        className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive"
                      >
                        <X className="size-3" />
                        Clear URL
                      </button>
                    )}
                  </div>

                  <Input
                    id="imageUrl"
                    name="imageUrl"
                    type="url"
                    required
                    value={formData.imageUrl}
                    onChange={handleInputChange}
                    placeholder="Paste a direct link to an image..."
                    className="h-11 border-border/80 bg-background/50 text-base shadow-xs transition-colors focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand dark:bg-input/20 md:text-sm"
                  />

                  {/* Clickable Quick-Picks */}
                  <div className="pt-1">
                    <p className="mb-2 text-xs font-medium text-muted-foreground">
                      Or select a themed quick-pick photo:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_PICK_IMAGES.map((item) => {
                        const Icon = item.icon;
                        const isSelected = activeQuickPick === item.name;
                        return (
                          <button
                            key={item.name}
                            type="button"
                            onClick={() => handleQuickPick(item)}
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-150",
                              isSelected
                                ? "border-brand bg-brand-soft text-brand font-semibold shadow-xs dark:bg-brand/20 dark:text-brand-foreground"
                                : "border-border bg-card text-muted-foreground hover:border-brand/40 hover:bg-brand-soft/50 hover:text-foreground",
                            )}
                          >
                            <Icon className="size-3.5 text-brand" />
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Live Image Preview */}
                  {formData.imageUrl && !imageError && (
                    <div className="mt-3 overflow-hidden rounded-xl border border-border/80 bg-muted/30">
                      <div className="flex items-center justify-between border-b border-border/60 bg-muted/40 px-3.5 py-2 text-xs font-medium text-muted-foreground">
                        <span className="flex items-center gap-1.5">
                          <ImageIcon className="size-3.5 text-brand" />
                          Live Card Preview
                        </span>
                        <span className="text-[11px] text-brand font-semibold">
                          Image Connected
                        </span>
                      </div>
                      <div className="relative aspect-21/9 w-full overflow-hidden bg-muted">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={formData.imageUrl}
                          alt="Cover Preview"
                          onError={() => setImageError(true)}
                          className="size-full object-cover transition-transform duration-300 hover:scale-105"
                        />
                        {formData.category && (
                          <span className="absolute top-2.5 left-2.5 rounded-md bg-brand/90 px-2.5 py-0.5 text-xs font-bold text-brand-foreground backdrop-blur-xs">
                            {formData.category}
                          </span>
                        )}
                      </div>
                    </div>
                  )}

                  {imageError && (
                    <p className="text-xs text-destructive">
                      Could not load the preview image from this URL. Please
                      verify the link.
                    </p>
                  )}
                </div>

                {/* Field 6: Description */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label
                      htmlFor="description"
                      className="flex items-center gap-2 text-sm font-semibold text-foreground"
                    >
                      <AlignLeft className="size-4 text-brand" />
                      <span>Detailed Overview</span>
                      <span className="text-destructive">*</span>
                    </Label>
                    <span className="text-xs text-muted-foreground">
                      {formData.description.length} characters
                    </span>
                  </div>

                  <Textarea
                    id="description"
                    name="description"
                    required
                    rows={5}
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="What is the purpose of this drive? What should volunteers bring or expect? Describe the impact..."
                    className="min-h-[120px] resize-y border-border/80 bg-background/50 text-base leading-relaxed shadow-xs transition-colors focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand dark:bg-input/20 md:text-sm"
                  />
                  <p className="text-xs text-muted-foreground">
                    Tip: Mention gear required, meeting guidelines, schedule,
                    and point of contact.
                  </p>
                </div>

                {/* Field 7: Organizer Email (Read-only / Verified) */}
                <div className="rounded-xl border border-border/80 bg-muted/20 p-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label
                        htmlFor="organizerEmail"
                        className="flex items-center gap-2 text-sm font-semibold text-foreground"
                      >
                        <Mail className="size-4 text-brand" />
                        <span>Organizer Email</span>
                      </Label>
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand/10 px-2 py-0.5 text-xs font-semibold text-brand dark:bg-brand/20 dark:text-brand-foreground">
                        <ShieldCheck className="size-3.5" />
                        Verified Host
                      </span>
                    </div>

                    <Input
                      id="organizerEmail"
                      name="organizerEmail"
                      disabled
                      readOnly
                      value={formData.organizerEmail}
                      className="h-10 cursor-not-allowed border-dashed border-border bg-muted/60 text-muted-foreground select-none"
                    />

                    <p className="text-xs text-muted-foreground">
                      This drive will be authenticated and attributed to your
                      verified Togetherly organizer profile.
                    </p>
                  </div>
                </div>

                {/* 4. Submit Button */}
                <div className="pt-2">
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative h-12 w-full rounded-xl bg-brand text-base font-bold text-brand-foreground shadow-md transition-all duration-200 hover:bg-brand/90 hover:shadow-lg hover:shadow-brand/20 active:scale-[0.99] disabled:opacity-60"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <Loader2 className="size-5 animate-spin" />
                        Publishing Your Initiative...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-2">
                        <Rocket className="size-5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        Publish Initiative
                      </span>
                    )}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  );
}
