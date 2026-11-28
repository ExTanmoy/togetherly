"use client";
import { ThemeToggle } from "./theme-toggle";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut, Menu, X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { showErrorToast, showInfoToast } from "@/components/custom-toast";
import { cn } from "@/lib/utils";
import { authClient } from "@/lib/auth.client";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Upcoming Events", href: "/events" },
  { label: "Create Event", href: "/events/create" },
  { label: "Manage Events", href: "/events/manage" },
  { label: "Joined Events", href: "/events/joined" },
];

// Public links shown to guests and while the session is still resolving.
const guestNavLinks = navLinks.filter((link) => link.href === "/events");

function isNavLinkActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href;
}

function NavLinkItems({
  variant,
  onNavigate,
  isAuthenticated,
}: {
  variant: "desktop" | "mobile";
  onNavigate?: () => void;
  isAuthenticated: boolean;
}) {
  const pathname = usePathname();
  const visibleLinks = isAuthenticated ? navLinks : guestNavLinks;

  return (
    <>
      {visibleLinks.map((link) => {
        const isActive = isNavLinkActive(pathname, link.href);

        if (variant === "mobile") {
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              onClick={onNavigate}
              className={cn(
                "rounded-xl px-4 py-2.5 text-sm transition-colors",
                isActive
                  ? "bg-brand-soft font-semibold text-brand"
                  : "font-medium text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {link.label}
            </Link>
          );
        }

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "rounded-full px-4 py-2 text-sm transition-colors",
              isActive
                ? "bg-brand-soft font-semibold text-brand"
                : "font-medium text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </>
  );
}

function NavLinkFallback({ variant }: { variant: "desktop" | "mobile" }) {
  return (
    <>
      {guestNavLinks.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            variant === "mobile"
              ? "rounded-xl px-4 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              : "rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
          )}
        >
          {link.label}
        </Link>
      ))}
    </>
  );
}

function Logo() {
  return (
    <Link
      href="/"
      className="flex shrink-0 items-center gap-2.5"
      aria-label="Togetherly home"
    >
      <Image
        src="/images/togetherly-symbol.svg"
        alt=""
        width={40}
        height={40}
        priority
        unoptimized
        className="size-9 sm:size-10"
      />
      <span className="hidden text-xl font-bold tracking-tight text-brand dark:text-green-400 min-[420px]:inline sm:text-2xl">
        Togetherly
      </span>
    </Link>
  );
}

function LoginLink() {
  return (
    <Link
      href="/login"
      className={cn(
        buttonVariants({ size: "lg" }),
        "h-10 rounded-full bg-brand px-5 text-brand-foreground hover:bg-brand/90",
      )}
    >
      Login
    </Link>
  );
}

function ProfileAvatar({ userImage }: { userImage?: string | null }) {
  const [imgError, setImgError] = useState(false);

  return (
    <Image
      src={!imgError && userImage?.trim() ? userImage : "/images/icon-profile.svg"}
      alt="Your profile"
      width={32}
      height={32}
      unoptimized
      referrerPolicy="no-referrer" 
      onError={() => setImgError(true)}
      className="size-8 rounded-full object-cover"
    />
  );
}

interface UserMenuProps {
  userName?: string | null;
  userEmail?: string | null;
  userImage?: string | null;
}

function UserMenu({ userName, userEmail, userImage }: UserMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const displayName = userName?.trim() || "User";

  useEffect(() => {
    if (!isOpen) return;

    function handlePointerDown(event: PointerEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isOpen]);

  // Logout Handler
  const handleLogout = async () => {
    setIsOpen(false);
    try {
      const { error } = await authClient.signOut();
      if (error) {
        showErrorToast(
          "Log out failed",
          error.message || "We could not sign you out. Please try again.",
        );
        return;
      }
      showInfoToast("Signed out", "You have been logged out successfully.");
    } catch (error) {
      console.error("Logout error:", error);
      showErrorToast(
        "Log out failed",
        "Something went wrong. Please check your connection and try again.",
      );
    }
  };

  return (
    <div ref={menuRef} className="relative flex items-center gap-1.5">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label="Open account menu"
        onClick={() => setIsOpen((open) => !open)}
        className="flex items-center gap-1.5 rounded-full border border-border bg-background py-1 pl-1 pr-2.5 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
      >
        <span
          className="group/avatar relative inline-flex shrink-0"
          title={displayName}
        >
          <ProfileAvatar key={userImage ?? ""} userImage={userImage} />
          <span
            role="tooltip"
            className="pointer-events-none invisible absolute top-full left-1/2 z-50 mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-border bg-popover px-2.5 py-1 text-xs font-medium text-popover-foreground opacity-0 shadow-md transition-all duration-150 group-hover/avatar:visible group-hover/avatar:opacity-100"
          >
            {displayName}
          </span>
        </span>
        <ChevronDown
          className={cn(
            "size-4 text-muted-foreground transition-transform",
            isOpen && "rotate-180",
          )}
        />
      </button>

      <button
        type="button"
        onClick={handleLogout}
        aria-label="Log out"
        title="Log out"
        className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
      >
        <LogOut className="size-4" />
      </button>

      {isOpen && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-xl border border-border bg-popover p-1.5 shadow-lg"
        >
          <div className="mb-1 rounded-lg bg-brand-soft px-3 py-2 dark:bg-brand/15">
            <p className="truncate text-sm font-semibold text-brand dark:text-brand-accent">
              {userName || "User"}
            </p>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {userEmail || "No email"}
            </p>
          </div>
          <hr className="my-1 border-border/70" />
          <Link
            role="menuitem"
            href="/profile"
            onClick={() => setIsOpen(false)}
            className="block rounded-lg px-3 py-2 text-sm text-popover-foreground hover:bg-muted"
          >
            Edit Profile
          </Link>
          <Link
            role="menuitem"
            href="/events/create"
            onClick={() => setIsOpen(false)}
            className="block rounded-lg px-3 py-2 text-sm text-popover-foreground hover:bg-muted"
          >
            Create Event
          </Link>
          <Link
            role="menuitem"
            href="/events/manage"
            onClick={() => setIsOpen(false)}
            className="block rounded-lg px-3 py-2 text-sm text-popover-foreground hover:bg-muted"
          >
            Manage Events
          </Link>
          <Link
            role="menuitem"
            href="/events/joined"
            onClick={() => setIsOpen(false)}
            className="block rounded-lg px-3 py-2 text-sm text-popover-foreground hover:bg-muted"
          >
            Joined Events
          </Link>

          <button
            type="button"
            role="menuitem"
            onClick={handleLogout}
            className="mt-1 block w-full rounded-lg px-3 py-2 text-left text-sm text-destructive hover:bg-destructive/10"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

type Session = typeof authClient.$Infer.Session;

interface AuthControlsProps {
  session: Session | null;
  isPending: boolean;
}

function AuthControls({ session, isPending }: AuthControlsProps) {
  // while checking the session a placeholder showing in a loading state .
  if (isPending) {
    return <div className="h-10 w-20 animate-pulse rounded-full bg-muted" />;
  }
  return session ? (
    <UserMenu
      userName={session.user?.name}
      userEmail={session.user?.email}
      userImage={session.user?.image}
    />
  ) : (
    <LoginLink />
  );
}

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { data: session, isPending } = authClient.useSession();

  // Guests and visitors whose session is still resolving only see public links,
  // so restricted links never flash before authentication is known.
  const isAuthenticated = !isPending && Boolean(session);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          <Suspense fallback={<NavLinkFallback variant="desktop" />}>
            <NavLinkItems variant="desktop" isAuthenticated={isAuthenticated} />
          </Suspense>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden items-center gap-2 sm:flex">
            <AuthControls session={session} isPending={isPending} />
          </div>
          <button
            type="button"
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 lg:hidden"
          >
            {isMenuOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-border/70 bg-background lg:hidden"
        >
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-1">
              <Suspense fallback={<NavLinkFallback variant="mobile" />}>
                <NavLinkItems
                  variant="mobile"
                  onNavigate={() => setIsMenuOpen(false)}
                  isAuthenticated={isAuthenticated}
                />
              </Suspense>
            </div>

            <div className="mt-3 border-t border-border/70 pt-3 sm:hidden">
              <AuthControls session={session} isPending={isPending} />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}