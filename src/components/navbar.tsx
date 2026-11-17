"use client";
import { ThemeToggle } from "./theme-toggle";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu,  X } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/", isActive: true },
  { label: "Upcoming Events", href: "/events" },
  { label: "Create Event", href: "/events/create" },
  { label: "Manage Events", href: "/events/manage" },
  { label: "Joined Events", href: "/events/joined" },
];

// Mock auth state until the backend is connected.
const isLoggedIn = false;

function Logo() {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Togetherly home">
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

function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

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

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="menu"
        aria-label="Open account menu"
        onClick={() => setIsOpen((open) => !open)}
        className="flex items-center gap-1.5 rounded-full border border-border bg-background py-1 pl-1 pr-2.5 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
      >
        <Image
          src="/images/icon-profile.svg"
          alt="Your profile"
          width={32}
          height={32}
          unoptimized
          className="size-8 rounded-full"
        />
        <ChevronDown
          className={cn(
            "size-4 text-muted-foreground transition-transform",
            isOpen && "rotate-180",
          )}
        />
      </button>

      {isOpen && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-2 w-48 overflow-hidden rounded-xl border border-border bg-popover p-1.5 shadow-lg"
        >
          <Link
            role="menuitem"
            href="/profile"
            onClick={() => setIsOpen(false)}
            className="block rounded-lg px-3 py-2 text-sm text-popover-foreground hover:bg-muted"
          >
            Profile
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
            onClick={() => setIsOpen(false)}
            className="mt-1 block w-full rounded-lg px-3 py-2 text-left text-sm text-destructive hover:bg-destructive/10"
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

function AuthControls() {
  return isLoggedIn ? <UserMenu /> : <LoginLink />;
}

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={link.isActive ? "page" : undefined}
              className={cn(
                "rounded-full px-4 py-2 text-sm transition-colors",
                link.isActive
                  ? "bg-brand-soft font-semibold text-brand"
                  : "font-medium text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="hidden items-center gap-2 sm:flex">
            <AuthControls />
          </div>
          <button
            type="button"
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex size-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 lg:hidden"
          >
            {isMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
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
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={link.isActive ? "page" : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  className={cn(
                    "rounded-xl px-4 py-2.5 text-sm transition-colors",
                    link.isActive
                      ? "bg-brand-soft font-semibold text-brand"
                      : "font-medium text-muted-foreground hover:bg-muted hover:text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="mt-3 border-t border-border/70 pt-3 sm:hidden">
              <AuthControls />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
