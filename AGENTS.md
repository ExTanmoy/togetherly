<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# togetherly

Single Next.js App Router app, no monorepo, no test suite. npm (`package-lock.json`); Node 22+ is required by `cn`.

## Commands

- `npm run dev` — dev server at :3000.
- `npm run build` — production build; regenerates route types and typechecks.
- `npm run lint` — plain `eslint` (flat config), no `next lint`. Lint one file: `npx eslint src/app/page.tsx`.
- Typecheck only: `npx next typegen && npx tsc --noEmit`. `LayoutProps<'/'>` / `PageProps<'/route'>` are globals generated into `.next/types`; never hand-write those prop types.
- No test runner installed — don't add `npm test`, Vitest, or Jest unprompted.

## Current app state

- Implemented routes: `/` and `/events/create` only. Navbar links to `/events`, `/events/manage`, `/events/joined`, `/login`, `/profile`, which don't exist yet; auth is mocked (`isLoggedIn = false` in `src/components/navbar.tsx`).
- Creating an event POSTs JSON to hardcoded `http://localhost:5000/create` (no env var, no API route here). The backend must run separately for submit to work.

## Structure

- `@/*` → `src/*` (tsconfig + `components.json` aliases).
- Page sections in `src/components/*`; shadcn UI in `src/components/ui`; helpers in `src/lib/utils.ts`.
- Static content lives in `src/data/*.json`, typed in `src/types/index.ts` (e.g. `CommunityAction` casts imported JSON).
- Local assets are SVGs in `public/images`, referenced as `/images/...`; `next.config.ts` allows any HTTPS host in `images.remotePatterns`.

## Design system

- Prefer the custom `brand` palette in `src/app/globals.css` (`text-brand`, `bg-brand-soft`, `text-brand-accent`, …) over new green values.
- Theme is custom, not `next-themes`: `layout.tsx` inlines a script reading `localStorage["togetherly-theme"]`; `ThemeToggle` toggles `.dark` on `<html>` and writes the same key. There is no `ThemeProvider`. `ui/sonner.tsx` calls `next-themes`' `useTheme`, so sonner falls back to `"system"` and doesn't follow the toggle.
- Toasts: use `showSuccessToast` / `showErrorToast` from `src/components/custom-toast.tsx`. `<Toaster />` is mounted once in the root layout; don't add another.

## Stack quirks (verify against the bundled docs before coding)

- `next.config.ts` enables `cacheComponents`, `partialPrefetching`, and `reactCompiler`. With Cache Components, uncached fetch/`cookies()`/`headers()` outside `<Suspense>` breaks prerender; fix with `<Suspense>`, `"use cache"` + `cacheLife`, or `export const instant = false`. Node runtime only — remove any `runtime` export, including `runtime = "nodejs"`.
- React Compiler is on: don't add `useMemo`/`useCallback` for performance; keep render pure.
- Tailwind v4 is compiled by the Turbopack loader `@tailwindcss/turbopack` in `next.config.ts`. No `postcss.config.*` or `tailwind.config.*`; theme tokens belong in `src/app/globals.css` (`@theme inline` + CSS vars). Turbopack is the only bundler.
- shadcn uses `base-nova` on Base UI (`@base-ui/react`), not Radix. Add with `npx shadcn add <name>`, read usage with `npx shadcn docs <name>`; don't install Radix primitives.
- `cn` comes from the `cn` npm package, re-exported by `src/lib/utils.ts`; generated UI files import `cn` from `"cn"` directly. Don't add clsx/tailwind-merge.
- Fonts: Inter defines `--font-sans` (used by `font-sans`); Josefin Sans is applied via `josefinSans.className` on `<html>`.

## AGENTS.md

- Only the `nextjs-agent-rules` block is managed by `next dev`; add project notes outside the markers.
