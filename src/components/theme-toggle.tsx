"use client";

import { useEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";

const THEME_STORAGE_KEY = "togetherly-theme";

export function ThemeToggle() {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark =
      storedTheme === "dark" || (storedTheme === null && prefersDark);

    document.documentElement.classList.toggle("dark", shouldUseDark);
    if (inputRef.current) {
      inputRef.current.checked = shouldUseDark;
    }
  }, []);

  function handleThemeChange(event: React.ChangeEvent<HTMLInputElement>) {
    const isDark = event.target.checked;

    document.documentElement.classList.toggle("dark", isDark);
    window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? "dark" : "light");
  }

  return (
    <label className="relative inline-flex h-8 w-16 shrink-0 cursor-pointer items-center rounded-full border border-border bg-muted/70 p-1 transition-colors has-focus-visible:ring-2 has-focus-visible:ring-brand/40 has-focus-visible:ring-offset-2 has-focus-visible:ring-offset-background">
      <input
        ref={inputRef}
        type="checkbox"
        role="switch"
        aria-label="Toggle dark mode"
        className="peer sr-only"
        onChange={handleThemeChange}
      />
      <span
        aria-hidden="true"
        className="absolute left-1 size-6 rounded-full bg-background shadow-sm ring-1 ring-black/5 transition-transform duration-200 peer-checked:translate-x-8"
      />
      <span className="relative z-10 flex w-1/2 justify-center">
        <Sun className="size-4 text-amber-500" />
      </span>
      <span className="relative z-10 flex w-1/2 justify-center">
        <Moon className="size-4 text-muted-foreground" />
      </span>
    </label>
  );
}
